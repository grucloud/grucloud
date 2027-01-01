import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { once } from "node:events";
import { access, mkdir, mkdtemp, readFile, writeFile } from "node:fs/promises";
import { createServer as createHttpServer } from "node:http";
import { createServer } from "node:https";
import { tmpdir } from "node:os";
import path from "node:path";
import { describe, it } from "node:test";
import { promisify } from "node:util";
import {
  all,
  applyTo,
  assign,
  callProp,
  eq,
  find,
  forEach,
  get,
  gte,
  identity,
  noop,
  not,
  pipe,
  prepend,
  switchCase,
  tap,
  tryCatch,
} from "riocuru";
import { reserveEmulators } from "../emulator/reserveEmulators.js";

const APP = path.join(import.meta.dirname, "../TestRunnerApp.js");

const PREFIX = path.join(tmpdir(), "test-runner-emulator-");

const execute = promisify(execFile);

// Prints what selects an account in gc, in the hooks and in the AWS CLI
const PRINT_ENV =
  'echo "$AWS_ENDPOINT_URL|$AWS_PROFILE|$AWS_ACCESS_KEY_ID$AWS_SECRET_ACCESS_KEY$LOCALSTACK|$AWS_SHARED_CREDENTIALS_FILE|$NODE_EXTRA_CA_CERTS"';

// The accounts are not used: no aws command is run.
const AWS = '#!/bin/sh\ntouch "$ROOT/aws.called"\nexit 1\n';

// The cleanup of the examples fails
const GC = "#!/bin/sh\nexit 1\n";

// It must not start the real one
const COLIMA =
  '#!/bin/sh\n[ "$1" = list ] && exit\necho "no colima" >&2\nexit 1\n';

const createDirectory = (directory) => mkdir(directory, { recursive: true });

const joinTo = (name) => (root) => path.join(root, name);

// writeTo("examples/a/package.json", 0o644)("{}")(root)
const writeTo = (name, mode) => (text) =>
  pipe(joinTo(name), tap(pipe(path.dirname, createDirectory)), (file) =>
    writeFile(file, text, { mode })
  );

const readFrom = (name) => (root) => readFile(path.join(root, name), "utf-8");

const createCertificate = (root) =>
  execute("openssl", [
    ...["req", "-x509", "-newkey", "rsa:2048", "-nodes", "-days", "1"],
    ...["-subj", "/CN=127.0.0.1", "-addext", "subjectAltName=IP:127.0.0.1"],
    ...["-keyout", `${root}/key.pem`, "-out", `${root}/ca.pem`],
  ]);

// The emulator only answers when its container runs
const NOT_STARTED = 0;

const writeExample = (root) =>
  pipe(
    prepend("examples/"),
    (example) => [
      writeTo(`${example}/resources.js`, 0o644)(""),
      writeTo(`${example}/package.json`, 0o644)("{}"),
    ],
    forEach(applyTo(root))
  );

const writeExamples = ({ root, names }) =>
  pipe(names, forEach(writeExample(root)));

const createRoot = pipe(
  () => mkdtemp(PREFIX),
  tap(createCertificate),
  tap(writeTo("aws", 0o755)(AWS)),
  tap(writeTo("gc", 0o755)(GC)),
  tap(writeTo("colima", 0o755)(COLIMA))
);

const waitForListening = (server) => once(server, "listening");

const sendStatus = (response) => (status) => response.writeHead(status).end();

// The status of the health check: the given one, or 200 when the container runs
const getHealth = switchCase(
  get("status"),
  get("status"),
  get("docker.state.isRunning"),
  200,
  503
);

// Any other path than the health check is not found.
const createEmulator = ({ key, cert, ...health }) =>
  createServer({ key, cert }, ({ url }, response) =>
    pipe(
      { ...health, url },
      switchCase(eq(get("url"), "/__admin/health"), getHealth, 404),
      sendStatus(response)
    )
  );

// The requests which change the containers, and their effect
const HANDLERS = [
  [/^POST .*\/containers\/.*\/exec$/, () => ({ Id: "1" })],
  [/^POST .*\/exec\/1\/start$/, get("peak")],
  [/^GET .*\/info$/, () => ({ MemTotal: 2 ** 34 })],
  [/^GET .*\/containers\/json/, () => []],
  [/^GET .*\/logs/, () => "out of memory"],
  [
    /^GET .*\/containers\/.*\/json/,
    ({ isRunning }) => ({ State: { Running: isRunning } }),
  ],
  [/^GET .*\/images\//, () => ({})],
  [/^POST .*\/create/, () => ({ Id: "1" })],
  [
    /^POST .*\/start$/,
    (docker) => {
      docker.calls.push("start");
      docker.isRunning = gte(docker.maxStarts, docker.calls.length)();
      docker.onStart();
    },
  ],
  [
    /^DELETE /,
    tap.if(get("isRunning"), (docker) => {
      docker.isRunning = false;
      docker.calls.push("stop");
    }),
  ],
];

const answerWith =
  (docker) =>
  (...[{ method, url }, response]) =>
    pipe(
      HANDLERS,
      find(([pattern]) => pattern.test(`${method} ${url}`)),
      ([, handle]) => handle(docker),
      (body) => response.writeHead(200).end(JSON.stringify(body ?? {}))
    );

const listenOn = (address) =>
  pipe(callProp("listen", address), waitForListening);

// 300 MiB
const PEAK = 314572800;

// Docker on a unix socket. isBroken: nothing listens.
// maxStarts: the containers which are started later stop at once.
const startDocker = ({ root, isBroken, maxStarts }) =>
  pipe(
    {
      isBroken,
      state: {
        calls: [],
        isRunning: false,
        onStart: noop,
        maxStarts,
        peak: PEAK,
      },
    },
    assign({ server: pipe(get("state"), answerWith, createHttpServer) }),
    tap.if(
      not(get("isBroken")),
      pipe(get("server"), listenOn(`${root}/d.sock`))
    )
  );

const startEmulator = pipe(
  all({
    key: pipe(get("root"), readFrom("key.pem")),
    cert: pipe(get("root"), readFrom("ca.pem")),
    status: get("status"),
    docker: get("docker"),
  }),
  createEmulator,
  callProp("listen", 0, "127.0.0.1"),
  tap(waitForListening)
);

const toPort = ({ server }) => `${server.address().port}`;

const writeCertificate = ({ root, home }) =>
  pipe(root, readFrom("ca.pem"), writeTo("ca.pem"), applyTo(home));

const executeApp = ({ root, port, emulator = port, args, command }) =>
  execute(
    process.execPath,
    [
      APP,
      ...["--input", `${root}/examples`],
      ...["--command", command],
      ...["--logs", `${root}/logs`],
      ...["--emulator", emulator],
      ...args,
    ],
    {
      env: {
        ROOT: root,
        HOME: root,
        PATH: `${root}${path.delimiter}${process.env.PATH}`,
        // What the developer has in the shell
        AWS_PROFILE: "prod",
        AWS_ACCESS_KEY_ID: "real-key",
        AWS_SECRET_ACCESS_KEY: "real-secret",
        LOCALSTACK: "1",
        // Never the Docker of the developer
        DOCKER_HOST: `unix://${root}/d.sock`,
      },
    }
  );

const spawnApp = pipe(
  assign({ running: (options) => ({ result: executeApp(options) }) }),
  // Ctrl+C as soon as the container is started
  tap.if(get("isInterrupted"), ({ docker: { state }, running: { result } }) => {
    state.onStart = () => result.child.kill("SIGINT");
  }),
  get("running.result")
);

// Runs gc-test with an emulator which listens
const runApp = ({
  status = 200,
  args = [],
  isBroken = false,
  isInterrupted = false,
  // Another run uses the emulator
  isReserved = false,
  command = PRINT_ENV,
  names = ["a"],
  maxStarts = Infinity,
  emulator,
}) =>
  pipe(
    {
      status,
      args,
      isBroken,
      isInterrupted,
      isReserved,
      command,
      names,
      maxStarts,
      emulator,
    },
    assign({ root: createRoot }),
    tap(writeExamples),
    assign({ docker: startDocker }),
    assign({ server: startEmulator }),
    assign({ port: toPort }),
    tap.if(get("isReserved"), ({ port }) => reserveEmulators([port])),
    assign({ home: ({ root, port }) => `${root}/.aws/emulator/${port}` }),
    tap(writeCertificate),
    assign({ result: tryCatch(spawnApp, identity) }),
    tap(({ server, docker }) => {
      server.close();
      docker.server.closeAllConnections();
      docker.server.close();
    })
  );

const assertOutput = (expected) =>
  tap(({ result: { stdout, stderr } }) =>
    assert.match(`${stdout}${stderr}`, expected)
  );

const assertFailed = tap(({ result }) => assert.equal(result.code, 1));

const assertPassed = tap(({ result }) =>
  assert.equal(result.code, undefined, result.stderr)
);

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

// The containers which were started and stopped, in order
const assertDocker = (expected) =>
  tap(pipe(get("docker.state.calls"), assertEqual(expected)));

const readLog = pipe(
  ({ root }) => execute("sh", ["-c", `cat ${root}/logs/*/a.log`]),
  get("stdout")
);

const assertEnv = tap(({ log, port, home }) =>
  assert.equal(
    log,
    `https://127.0.0.1:${port}|default||${home}/emulator_credentials|${home}/ca.pem\n`
  )
);

const assertNoAccount = ({ root }) =>
  assert.rejects(() => access(`${root}/aws.called`), { code: "ENOENT" });

describe("gc-test --emulator", () => {
  it("runs the examples on the emulator, without any account", () =>
    pipe(
      {},
      runApp,
      assertOutput(/in 1 examples, on 1 AWS emulators/),
      assertOutput(/a \[emulator:\d+\]/),
      assertOutput(/1 passed, 0 failed/),
      assign({ log: readLog }),
      assertEnv,
      assertNoAccount
    ));

  it("runs the expensive examples: an emulator costs nothing", () =>
    pipe(
      { names: ["a", "RDS/postgres"] },
      runApp,
      assertPassed,
      assertOutput(/in 2 examples, on 1 AWS emulators/)
    ));

  it("does not start nor stop an emulator which already runs", () =>
    pipe({}, runApp, assertPassed, assertDocker([])));

  it("starts an emulator which does not run, and stops it at the end", () =>
    pipe(
      { status: NOT_STARTED },
      runApp,
      assertPassed,
      assertOutput(/Starting the AWS Emulator on \d+/),
      assertOutput(
        /Memory used at most: \d+ 300 MiB. Together 300 MiB, of the 16384 MiB of Docker/
      ),
      assertDocker(["start", "stop"])
    ));

  // The resources which are left would make the next examples fail
  it("replaces the emulator after a cleanup which fails", () =>
    pipe(
      { status: NOT_STARTED, names: ["a", "b"], command: "npm t" },
      runApp,
      assertFailed,
      assertOutput(/0 passed, 2 failed/),
      assertDocker(["start", "stop", "start", "stop"])
    ));

  it("does not replace an emulator that it did not start", () =>
    pipe(
      { names: ["a", "b"], command: "npm t" },
      runApp,
      assertOutput(/0 passed, 2 failed/),
      assertDocker([])
    ));

  it("stops using an emulator which does not start again", () =>
    pipe(
      {
        status: NOT_STARTED,
        names: ["a", "b"],
        command: "npm t",
        maxStarts: 1,
      },
      runApp,
      assertFailed,
      assertOutput(/0 passed, 1 failed, 1 not run/),
      assertOutput(/emulator:\d+: The emulator does not answer on port/)
    ));

  it("keeps the emulator with --no-cleanup", () =>
    pipe(
      { status: NOT_STARTED, args: ["--no-cleanup"] },
      runApp,
      assertPassed,
      assertDocker(["start"])
    ));

  it("runs nothing when an emulator does not start", () =>
    pipe(
      { status: NOT_STARTED, isBroken: true },
      runApp,
      assertFailed,
      assertOutput(/no colima/),
      assertOutput(/colima does not start, see above/),
      assertDocker([])
    ));

  // The parent of the command is the runner
  it("stops the emulator after a Ctrl+C during the examples", () =>
    pipe(
      { status: NOT_STARTED, command: "kill -INT $PPID" },
      runApp,
      assertOutput(/1 passed, 0 failed/),
      assertDocker(["start", "stop"])
    ));

  it("removes the emulator after a Ctrl+C during its start", () =>
    pipe(
      { status: 503, isInterrupted: true },
      runApp,
      assertFailed,
      assertOutput(/Interrupted/),
      assertDocker(["start", "stop"])
    ));

  it("refuses an emulator that another run uses, and does not stop it", () =>
    pipe(
      { status: 503, isReserved: true },
      runApp,
      assertFailed,
      assertOutput(/is used by another run/),
      assertDocker([])
    ));

  // The test must not use the ports of the developer: Docker does not answer
  it("chooses the emulators with auto", () =>
    pipe(
      { emulator: "auto", isBroken: true },
      runApp,
      assertFailed,
      assertOutput(/colima does not start, see above/),
      assertDocker([])
    ));

  // The slowest example takes about a minute, but gc may wait for hours
  it("kills an example after 3 minutes by default", () =>
    pipe({}, runApp, assertOutput(/AWS emulators, 3 minutes each at most/)));

  it("uses another timeout", () =>
    pipe(
      { args: ["--timeout", "5"] },
      runApp,
      assertOutput(/AWS emulators, 5 minutes each at most/)
    ));

  it("refuses auto with a port", () =>
    pipe(
      { emulator: "auto", args: ["--emulator", "9297"], isBroken: true },
      runApp,
      assertFailed,
      assertOutput(/use --emulator auto, or --emulator with ports/)
    ));

  it("refuses the profiles", () =>
    pipe(
      { args: ["--profiles", "prod"] },
      runApp,
      assertFailed,
      assertOutput(/use either --emulator or --profiles/)
    ));
});
