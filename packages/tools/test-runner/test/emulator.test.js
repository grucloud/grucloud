import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { once } from "node:events";
import { access, mkdir, mkdtemp, readFile, writeFile } from "node:fs/promises";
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
  get,
  identity,
  pipe,
  switchCase,
  tap,
  tryCatch,
} from "riocuru";

const APP = path.join(import.meta.dirname, "../TestRunnerApp.js");

const PREFIX = path.join(tmpdir(), "test-runner-emulator-");

const execute = promisify(execFile);

// Prints what selects an account in gc, in the hooks and in the AWS CLI
const PRINT_ENV =
  'echo "$AWS_ENDPOINT_URL|$AWS_PROFILE|$AWS_ACCESS_KEY_ID$AWS_SECRET_ACCESS_KEY$LOCALSTACK|$AWS_SHARED_CREDENTIALS_FILE|$NODE_EXTRA_CA_CERTS"';

// The accounts are not used: no aws command is run.
const AWS = '#!/bin/sh\ntouch "$ROOT/aws.called"\nexit 1\n';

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

const createRoot = pipe(
  () => mkdtemp(PREFIX),
  tap(createCertificate),
  tap(writeTo("examples/a/resources.js", 0o644)("")),
  tap(writeTo("examples/a/package.json", 0o644)("{}")),
  tap(writeTo("aws", 0o755)(AWS))
);

const waitForListening = (server) => once(server, "listening");

const sendStatus = (response) => (status) => response.writeHead(status).end();

// The status is the one of the health check, any other path is not found.
const createEmulator = ({ key, cert, status }) =>
  createServer({ key, cert }, ({ url }, response) =>
    pipe(
      url,
      switchCase(eq("/__admin/health"), status, 404),
      sendStatus(response)
    )
  );

const startEmulator = pipe(
  all({
    key: pipe(get("root"), readFrom("key.pem")),
    cert: pipe(get("root"), readFrom("ca.pem")),
    status: get("status"),
  }),
  createEmulator,
  callProp("listen", 0, "127.0.0.1"),
  tap(waitForListening)
);

const toPort = ({ server }) => `${server.address().port}`;

const writeCertificate = ({ root, home }) =>
  pipe(root, readFrom("ca.pem"), writeTo("ca.pem"), applyTo(home));

const spawnApp = ({ root, port, args }) =>
  execute(
    process.execPath,
    [
      APP,
      ...["--input", `${root}/examples`],
      ...["--command", PRINT_ENV],
      ...["--logs", `${root}/logs`],
      ...["--emulator", port],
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
      },
    }
  );

// Runs gc-test with an emulator which listens
const runApp = ({ status = 200, args = [] }) =>
  pipe(
    { status, args },
    assign({ root: createRoot }),
    assign({ server: startEmulator }),
    assign({ port: toPort }),
    assign({ home: ({ root, port }) => `${root}/.aws/emulator/${port}` }),
    tap(writeCertificate),
    assign({ result: tryCatch(spawnApp, identity) }),
    tap(({ server }) => server.close())
  );

const assertOutput = (expected) =>
  tap(({ result: { stdout, stderr } }) =>
    assert.match(`${stdout}${stderr}`, expected)
  );

const assertFailed = tap(({ result }) => assert.equal(result.code, 1));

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

  it("runs nothing when an emulator is not started", () =>
    pipe(
      { args: ["1"] },
      runApp,
      assertFailed,
      assertOutput(/emulator:1 does not answer: ENOENT/)
    ));

  it("runs nothing when an emulator is not healthy", () =>
    pipe(
      { status: 503 },
      runApp,
      assertFailed,
      assertOutput(/does not answer: its health check returns 503/)
    ));

  it("refuses the profiles", () =>
    pipe(
      { args: ["--profiles", "prod"] },
      runApp,
      assertFailed,
      assertOutput(/use either --emulator or --profiles/)
    ));
});
