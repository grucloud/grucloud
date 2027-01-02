import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import {
  access,
  chmod,
  mkdir,
  mkdtemp,
  readFile,
  readdir,
  writeFile,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { describe, it } from "node:test";
import { setTimeout as sleep } from "node:timers/promises";
import {
  all,
  append,
  assign,
  callProp,
  find,
  forEach,
  get,
  includes,
  join,
  map,
  or,
  pipe,
  pluck,
  prepend,
  switchCase,
  tap,
  tryCatch,
  unless,
  endsWith,
} from "riocuru";
import { CREDENTIALS, startFakeAws } from "./fakeAws.js";

const APP = path.join(import.meta.dirname, "../TestRunnerApp.js");

const PREFIX = path.join(tmpdir(), "test-runner-");

// Records its calls, and does what the test wants.
const GC = `#!/bin/sh
echo "$AWS_PROFILE $(basename "$PWD") $*" >> "$ROOT/gc.calls"
eval "$ON_CLEANUP"
`;

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

const joinTo = (root) => (name) => path.join(root, name);

const createDirectory = (directory) => mkdir(directory, { recursive: true });

const writeTo = (name) => (text) => (directory) =>
  writeFile(path.join(directory, name), text);

const toPackage = (test) => JSON.stringify({ scripts: { test } });

const writeExample = (testScript) =>
  pipe(
    tap(createDirectory),
    tap(writeTo("resources.js")("")),
    tap(pipe(testScript, toPackage, writeTo("package.json")))
  );

const makeExecutable = (file) => chmod(file, 0o755);

const ALL_PROFILES = ["e2e-a", "e2e-b", "e2e-same-as-a", "e2e-old"];

const toConfig = (profiles) => JSON.stringify({ profiles });

// { names } => the directory with the examples, the gc command, and the config file
const createRoot = ({
  names,
  configText = toConfig(ALL_PROFILES),
  testScript = "true",
}) =>
  pipe(
    () => mkdtemp(PREFIX),
    tap(writeTo("credentials")(CREDENTIALS)),
    tap(writeTo("gc")(GC)),
    tap(writeTo("config.json")(configText)),
    tap((root) => pipe("gc", joinTo(root), makeExecutable)),
    tap((root) => pipe("examples", joinTo(root), createDirectory)),
    tap((root) =>
      pipe(
        names,
        map(prepend("examples/")),
        map(joinTo(root)),
        forEach(writeExample(testScript))
      )
    )
  )();

// No --input when it is empty
const toInput = switchCase(
  get("input"),
  ({ root, input }) => ["--input", `${root}/${input}`],
  () => []
);

// Never the config.json of the developer
const spawnApp = ({
  root,
  endpoint,
  command,
  input = "examples",
  config = "config.json",
  onCleanup = "",
  // Without the prices, except in the tests of the free examples
  selection = ["--paid"],
  args = [],
}) =>
  spawn(
    process.execPath,
    [
      APP,
      ...toInput({ root, input }),
      ...["--command", command],
      ...["--logs", `${root}/logs`],
      ...["--config", `${root}/${config}`],
      ...selection,
      ...args,
    ],
    {
      env: {
        ROOT: root,
        ON_CLEANUP: onCleanup,
        PATH: `${root}${path.delimiter}${process.env.PATH}`,
        AWS_CONFIG_FILE: "/dev/null",
        AWS_SHARED_CREDENTIALS_FILE: `${root}/credentials`,
        AWS_ENDPOINT_URL: endpoint,
      },
    }
  );

const collectOutput = (app) =>
  pipe(
    app,
    get("child"),
    all([get("stdout"), get("stderr")]),
    forEach(
      callProp("on", "data", (chunk) => {
        app.output += chunk;
      })
    )
  );

const readText = (file) => readFile(file, "utf-8");

const findFile = (name) =>
  pipe((logs) => readdir(logs, { recursive: true }), find(endsWith(name)));

// The content of a file of the logs, or undefined when nothing was run
const readLogs = (name) =>
  pipe(
    get("root"),
    append("/logs"),
    tryCatch(
      (logs) => pipe(logs, findFile(name), joinTo(logs), readText, JSON.parse),
      () => undefined
    )
  );

// { results, dropped }
const readReport = readLogs("results.json");

const startIn = pipe(
  assign({ endpoint: pipe(get("root"), startFakeAws) }),
  assign({ child: spawnApp, output: () => "" }),
  tap(collectOutput)
);

const start = pipe(assign({ root: createRoot }), startIn);

const isClosed = pipe(get("child.exitCode"), Number.isInteger);

const pause = () => sleep(20);

// The app may end before the condition: the assertions show its output.
const waitUntil = (condition) =>
  unless(
    or(condition, isClosed),
    pipe(tap(pause), (app) => waitUntil(condition)(app))
  );

const waitForText = (text) => waitUntil(pipe(get("output"), includes(text)));

const waitForEnd = pipe(
  waitUntil(isClosed),
  assign({ code: get("child.exitCode"), report: readReport })
);

const runApp = pipe(start, waitForEnd);

const runIn = pipe(startIn, waitForEnd);

const interrupt = tap(({ child }) => child.kill("SIGINT"));

const hasPid = tryCatch(
  pipe(get("root"), append("/pid"), access, () => true),
  () => false
);

const isAlive = tryCatch(
  (pid) => process.kill(pid, 0),
  () => false
);

const assertCode = (code) =>
  tap((app) => assert.equal(app.code, code, app.output));

const assertOutput = (expected) =>
  tap(({ output }) => assert.match(output, expected));

const assertNoOutput = (unexpected) =>
  tap(({ output }) => assert.doesNotMatch(output, unexpected));

const assertStatuses = (expected) =>
  tap(
    pipe(
      get("report.results"),
      map(all([get("name"), get("status")])),
      Object.fromEntries,
      assertEqual(expected)
    )
  );

// The commands below write the pid of their child in this file.
const assertChildKilled = tap(
  pipe(
    get("root"),
    append("/pid"),
    readText,
    Number,
    isAlive,
    assertEqual(false)
  )
);

const readCleanups = tryCatch(
  pipe(get("root"), append("/gc.calls"), readText),
  () => ""
);

const assertCleanups = (expected) =>
  tap(pipe(readCleanups, assertEqual(expected)));

const WAIT_FOR_EVER =
  'sleep 60 & echo $! > "$ROOT/tmp"; mv "$ROOT/tmp" "$ROOT/pid"; wait';

// "gc price" writes the costs of the example in its last argument: nothing when it fails.
const PRICES = `
case "$PWD" in
  *free|*paid-update|*failed-json|*space-update) costs='{ "cost": [] }';;
  *unknown) costs='{ "cost": [] }, {}';;
  *paid) costs='{ "cost": [{ "name": "a", "monthly": 1 }] }';;
  *nothing) costs='';;
  *) exit 1;;
esac
case "$3" in test/resourcesUpdate1.js|"test/resources update.js") costs='{}';; esac
for file; do :; done
echo "{ \\"result\\": { \\"results\\": [{ \\"resources\\": [$costs] }] } }" > "$file"
case "$PWD" in *failed-json) exit 1;; esac
`;

const addUpdate = ({ name, file = "resourcesUpdate1.js" }) =>
  tap(({ root }) =>
    pipe(
      ["examples", name, "test"],
      join(path.sep),
      joinTo(root),
      tap(createDirectory),
      writeTo(file)("")
    )
  );

const assertLog = ({ log, profile }) =>
  pipe(log, readText, assertEqual(`${profile} true\n`));

describe("gc-test", () => {
  it("exits with 0 when all the examples pass, one profile per account", () =>
    pipe(
      {
        names: ["a", "b", "c"],
        command: 'echo "$AWS_PROFILE $CONTINUOUS_INTEGRATION"',
      },
      runApp,
      assertCode(0),
      assertOutput(/3 passed, 0 failed, 0 not run/),
      assertOutput(/Not using e2e-same-as-a, same account as e2e-a/),
      assertStatuses({ a: "passed", b: "passed", c: "passed" }),
      get("report.results"),
      forEach(assertLog)
    ));

  it("uses the profile instead of a web identity", () =>
    pipe(
      {
        names: ["a"],
        command: 'test "${GRUCLOUD_ROLE_WEB_IDENTITY_ARN-unset}" = ""',
      },
      runApp,
      assertCode(0)
    ));

  it("exits with 1 and shows the failures", () =>
    pipe(
      {
        names: ["a", "b", "killed"],
        command:
          'case "$PWD" in *b) echo first; echo boom >&2; exit 3;; *killed) kill -9 $$;; esac',
      },
      runApp,
      assertCode(1),
      assertOutput(/b \[e2e-[ab]\]: exit code 3, after \ds\n +boom\n/),
      assertOutput(/killed \[e2e-[ab]\]: killed by SIGKILL/),
      assertOutput(/1 passed, 2 failed, 0 not run/),
      assertStatuses({ a: "passed", b: "failed", killed: "failed" })
    ));

  it("writes the durations, the slowest example first", () =>
    pipe(
      {
        names: ["a", "slow"],
        command: 'case "$PWD" in *slow) sleep 2;; esac',
      },
      runApp,
      readLogs("durations.json"),
      get("durations"),
      pluck("name"),
      assertEqual(["slow", "a"])
    ));

  it("shows the first error of gc, rather than the last line", () =>
    pipe(
      {
        names: ["a"],
        command:
          'printf "10:54:45.100 info : Common       ok\\n10:54:45.473 error: Common       ValidationException: no master\\n10:54:46.461 error: ProviderGru  Error running tests\\n   at async Test.run\\n"; exit 1',
      },
      runApp,
      assertCode(1),
      assertOutput(
        /exit code 1, after \ds\n +ValidationException: no master\n/
      ),
      assertNoOutput(/\n +(?:Error running tests|at async)/)
    ));

  it("does not count an example whose tests are skipped as passed", () =>
    pipe(
      {
        names: ["a", "all-skipped", "one-skipped"],
        command:
          'case "$PWD" in *all-*) printf "ℹ tests 0\\nℹ pass 0\\nℹ fail 0\\n";; *one-*) printf "ℹ pass 0\\nℹ pass 1\\n";; esac',
      },
      runApp,
      assertCode(0),
      assertOutput(/- all-skipped \[e2e-[ab]\] skipped\n/),
      assertNoOutput(/Skipped by their tests/),
      assertOutput(/2 passed, 0 failed, 0 not run, 1 skipped, in \d+s\n/),
      assertStatuses({
        a: "passed",
        "all-skipped": "skipped",
        "one-skipped": "passed",
      })
    ));

  it("fails when the command does not exist", () =>
    pipe(
      { names: ["a"], command: "no-such-command" },
      runApp,
      assertCode(1),
      assertOutput(/a \[e2e-a\]: exit code 127/)
    ));

  it("runs the example of a profile which stops working on another one", () =>
    pipe(
      {
        names: ["a", "b", "c", "d"],
        command:
          'if [ "$AWS_PROFILE" = e2e-b ]; then touch "$ROOT/revoked"; exit 1; fi; sleep 0.2',
      },
      runApp,
      assertCode(0),
      assertOutput(/e2e-b: Session expired\. b may have left resources/),
      assertStatuses({ a: "passed", b: "passed", c: "passed", d: "passed" }),
      get("report.results"),
      pluck("profile"),
      assertEqual(["e2e-a", "e2e-a", "e2e-a", "e2e-a"])
    ));

  it("does not run the examples when no profile is left", () =>
    pipe(
      {
        names: ["a", "b"],
        command: 'touch "$ROOT/revoked"; exit 1',
        args: ["--profiles", "e2e-b"],
      },
      runApp,
      assertCode(1),
      assertOutput(/Not run:\n  - a\n  - b\n/),
      assertOutput(/0 passed, 0 failed, 2 not run/)
    ));

  it("kills the command and its children after the timeout", () =>
    pipe(
      {
        names: ["a"],
        command:
          'sleep 60 & echo $! > "$ROOT/tmp"; mv "$ROOT/tmp" "$ROOT/pid"; wait',
        args: ["--timeout", "0.01"],
      },
      runApp,
      assertCode(1),
      assertOutput(/a \[e2e-a\]: timeout/),
      assertChildKilled
    ));

  it("waits for the running examples after Ctrl+C", () =>
    pipe(
      {
        names: ["a", "b"],
        command: 'until [ -f "$ROOT/go" ]; do sleep 0.05; done',
        args: ["--profiles", "e2e-a"],
      },
      start,
      waitForText("- a [e2e-a]"),
      interrupt,
      waitForText("Stopping"),
      tap(pipe(get("root"), writeTo("go")(""))),
      waitForEnd,
      assertCode(1),
      assertStatuses({ a: "passed", b: "not run" })
    ));

  it("kills the running examples after a second Ctrl+C", () =>
    pipe(
      {
        names: ["a", "b"],
        command:
          'sleep 60 & echo $! > "$ROOT/tmp"; mv "$ROOT/tmp" "$ROOT/pid"; wait',
        args: ["--profiles", "e2e-a"],
      },
      start,
      waitUntil(hasPid),
      interrupt,
      waitForText("Stopping"),
      interrupt,
      waitForEnd,
      assertCode(1),
      assertOutput(/a \[e2e-a\]: killed by SIGTERM/),
      assertStatuses({ a: "failed", b: "not run" }),
      assertChildKilled
    ));

  it("destroys the resources of the tests which fail, with the same profile", () =>
    pipe(
      {
        names: ["a", "b"],
        command: "npm t",
        testScript: 'case "$PWD" in *b) exit 3;; esac',
        args: ["--profiles", "e2e-a"],
      },
      runApp,
      assertCode(1),
      assertCleanups("e2e-a b destroy -f\n"),
      assertOutput(
        /b \[e2e-a\]: exit code \d+, after \d+s, resources destroyed\n/
      ),
      get("report.results"),
      find(get("cleanup")),
      get("cleanup.status"),
      assertEqual("done")
    ));

  it("shows the log of a cleanup which fails", () =>
    pipe(
      {
        names: ["a"],
        command: "npm t",
        testScript: "exit 3",
        onCleanup: "exit 4",
      },
      runApp,
      assertCode(1),
      assertOutput(
        /, resources not destroyed: exit code 4\n .+\n .+\/a\.log\n .+\/a\.cleanup\.log\n/
      )
    ));

  it("keeps the resources with --no-cleanup", () =>
    pipe(
      {
        names: ["a"],
        command: "npm t",
        testScript: "exit 3",
        args: ["--no-cleanup"],
      },
      runApp,
      assertCode(1),
      assertCleanups("")
    ));

  it("never destroys the resources after another command than the tests", () =>
    pipe(
      { names: ["a"], command: "gc plan", onCleanup: "exit 3" },
      runApp,
      assertCode(1),
      assertCleanups("e2e-a a plan\n")
    ));

  it("destroys the resources of the examples killed by a second Ctrl+C", () =>
    pipe(
      {
        names: ["a", "b"],
        command: "npm t",
        testScript: WAIT_FOR_EVER,
        args: ["--profiles", "e2e-a"],
      },
      start,
      waitUntil(hasPid),
      interrupt,
      waitForText("and destroy their resources"),
      interrupt,
      waitForEnd,
      assertCode(1),
      assertChildKilled,
      assertCleanups("e2e-a a destroy -f\n"),
      assertStatuses({ a: "failed", b: "not run" })
    ));

  it("stops the cleanup with a third Ctrl+C", () =>
    pipe(
      {
        names: ["a"],
        command: "npm t",
        testScript: "exit 3",
        onCleanup: WAIT_FOR_EVER,
      },
      start,
      waitUntil(hasPid),
      interrupt,
      waitForText("Stopping"),
      interrupt,
      waitForText("Killing the examples"),
      interrupt,
      waitForEnd,
      assertCode(1),
      assertChildKilled,
      assertOutput(/resources not destroyed: killed by SIGTERM/)
    ));

  it("shows the command before running it", () =>
    pipe(
      { names: ["a", "b"], command: "true" },
      runApp,
      assertCode(0),
      assertOutput(/Running "true" in 2 examples, on 2 AWS accounts/)
    ));

  it("runs nothing when the command is given without -c", () =>
    pipe(
      { names: ["a"], command: "true", args: ["npm t"] },
      runApp,
      assertCode(1),
      assertOutput(/unexpected argument 'npm t', did you mean -c "npm t"\?/),
      ({ report }) => assert.equal(report, undefined)
    ));

  it("runs a single example", () =>
    pipe(
      { names: ["a", "b"], command: "true", input: "examples/a" },
      runApp,
      assertCode(0),
      assertStatuses({ a: "passed" })
    ));

  it("skips the expensive examples", () =>
    pipe(
      { names: ["RDS/postgres", "Lambda/simple"], command: "true" },
      runApp,
      assertCode(0),
      assertOutput(/Skipping 1 expensive examples/),
      assertStatuses({ "Lambda/simple": "passed" })
    ));

  it("runs the expensive examples with --expensive", () =>
    pipe(
      {
        names: ["RDS/postgres", "Lambda/simple"],
        command: "true",
        selection: ["--expensive"],
      },
      runApp,
      assertCode(0),
      assertStatuses({ "Lambda/simple": "passed", "RDS/postgres": "passed" })
    ));

  it("only runs the free examples by default", () =>
    pipe(
      {
        names: [
          "RDS/free",
          "unknown",
          "paid",
          "nothing",
          "price-fails",
          "failed-json",
        ],
        command: "true",
        onCleanup: PRICES,
        selection: [],
      },
      runApp,
      assertCode(0),
      assertOutput(/Skipping 5 examples which are not free.*use --paid/),
      assertStatuses({ "RDS/free": "passed" })
    ));

  it("only runs the free examples of --services", () =>
    pipe(
      {
        names: ["RDS/free", "RDS/paid"],
        command: "true",
        onCleanup: PRICES,
        selection: [],
        args: ["--services", "RDS"],
      },
      runApp,
      assertCode(0),
      assertStatuses({ "RDS/free": "passed" })
    ));

  it("does not run an example whose update is not free", () =>
    pipe(
      {
        names: ["paid-update"],
        command: "true",
        onCleanup: PRICES,
        selection: [],
      },
      assign({ root: createRoot }),
      addUpdate({ name: "paid-update" }),
      runIn,
      assertCode(1),
      assertOutput(/no examples in/)
    ));

  it("passes an update filename with spaces as one argument", () =>
    pipe(
      {
        names: ["space-update"],
        command: "true",
        onCleanup: PRICES,
        selection: [],
      },
      assign({ root: createRoot }),
      addUpdate({ name: "space-update", file: "resources update.js" }),
      runIn,
      assertCode(1),
      assertOutput(/no examples in/)
    ));

  it("runs the services of the config file without --input", () =>
    pipe(
      {
        names: [],
        command: "true",
        input: "",
        configText: '{ "profiles": ["e2e-a"], "services": ["CloudTrail"] }',
      },
      runApp,
      assertCode(0),
      assertStatuses({ "CloudTrail/cloudtrail-simple": "passed" })
    ));

  it("prefers --input to the services of the config file", () =>
    pipe(
      {
        names: ["a"],
        command: "true",
        configText: '{ "profiles": ["e2e-a"], "services": ["CloudTrail"] }',
      },
      runApp,
      assertCode(0),
      assertStatuses({ a: "passed" })
    ));

  it("runs the services of --services, even the expensive ones", () =>
    pipe(
      {
        names: ["RDS/postgres", "Lambda/simple", "EC2/vpc"],
        command: "true",
        args: ["--services", "RDS", "EC2"],
      },
      runApp,
      assertCode(0),
      assertStatuses({ "RDS/postgres": "passed", "EC2/vpc": "passed" })
    ));

  it("fails when a service does not exist", () =>
    pipe(
      {
        names: ["EC2/vpc"],
        command: "true",
        args: ["--services", "EC2", "Nope"],
      },
      runApp,
      assertCode(1),
      assertOutput(/no Nope in .*examples/)
    ));

  it("does not run the examples that the config file excludes", () =>
    pipe(
      {
        names: [],
        command: "true",
        input: "",
        configText:
          '{ "profiles": ["e2e-a"], "services": ["CloudTrail", "XRay"], "exclude": ["XRay/xray-simple"] }',
      },
      runApp,
      assertCode(0),
      assertOutput(/Skipping 1 examples which the config file excludes/),
      assertStatuses({
        "CloudTrail/cloudtrail-simple": "passed",
        "XRay/xray-group": "passed",
      })
    ));

  it("fails when an excluded example does not exist", () =>
    pipe(
      {
        names: ["a"],
        command: "true",
        configText: '{ "profiles": ["e2e-a"], "exclude": ["XRay/nope"] }',
      },
      runApp,
      assertCode(1),
      assertOutput(/config\.json: "exclude": not in examples\/aws: XRay\/nope/)
    ));

  it("fails when the excluded examples are not a list", () =>
    pipe(
      {
        names: ["a"],
        command: "true",
        configText: '{ "profiles": ["e2e-a"], "exclude": "XRay" }',
      },
      runApp,
      assertCode(1),
      assertOutput(/config\.json: "exclude" must be a list/)
    ));

  it("fails when the services of the config file are not a list", () =>
    pipe(
      {
        names: [],
        command: "true",
        input: "",
        configText: '{ "profiles": ["e2e-a"], "services": "EC2" }',
      },
      runApp,
      assertCode(1),
      assertOutput(/config\.json: "services" must be a list/)
    ));

  it("fails without examples", () =>
    pipe(
      { names: [], command: "true" },
      runApp,
      assertCode(1),
      assertOutput(/no examples in /)
    ));

  it("fails without a profile which works", () =>
    pipe(
      { names: ["a"], command: "true", args: ["--profiles", "e2e-old"] },
      runApp,
      assertCode(1),
      assertOutput(/no AWS profile works/)
    ));

  it("gives 2 hours to an example by default", () =>
    pipe(
      { names: ["a"], command: "true" },
      runApp,
      assertOutput(/AWS accounts?, 120 minutes each at most/)
    ));

  it("fails when the timeout is not a number", () =>
    pipe(
      { names: ["a"], command: "true", args: ["--timeout", "soon"] },
      runApp,
      assertCode(1),
      assertOutput(/--timeout must be a number of minutes/)
    ));

  it("uses the profiles of the config file", () =>
    pipe(
      {
        names: ["a", "b"],
        command: 'test "$AWS_PROFILE" = e2e-b',
        configText: '{ "profiles": ["e2e-b"] }',
      },
      runApp,
      assertCode(0),
      assertStatuses({ a: "passed", b: "passed" })
    ));

  it("prefers --profiles to the config file", () =>
    pipe(
      {
        names: ["a"],
        command: 'test "$AWS_PROFILE" = e2e-a',
        configText: '{ "profiles": ["e2e-b"] }',
        args: ["--profiles", "e2e-a"],
      },
      runApp,
      assertCode(0)
    ));

  it("fails when the config file does not exist", () =>
    pipe(
      { names: ["a"], command: "true", config: "missing.json" },
      runApp,
      assertCode(1),
      assertOutput(/cannot read the config file .*missing\.json: ENOENT/)
    ));

  it("fails when the config file has no list of profiles", () =>
    pipe(
      { names: ["a"], command: "true", configText: '{ "profiles": "e2e-a" }' },
      runApp,
      assertCode(1),
      assertOutput(
        /config\.json: "profiles" must be a list of AWS profile names/
      )
    ));

  it("writes failed.json and re-runs only the failed examples with --failed", () =>
    pipe(
      { names: ["a", "b", "c"], command: 'test "$(basename "$PWD")" != b' },
      runApp,
      assertCode(1),
      assertStatuses({ a: "passed", b: "failed", c: "passed" }),
      tap(pipe(readLogs("failed.json"), pluck("name"), assertEqual(["b"]))),
      ({ root, endpoint }) => ({
        root,
        endpoint,
        command: "true",
        args: ["--failed"],
      }),
      assign({ child: spawnApp, output: () => "" }),
      tap(collectOutput),
      waitForEnd,
      assertCode(0),
      assertOutput(/Running "true" in 1 examples/),
      tap(pipe(readLogs("failed.json"), assertEqual([])))
    ));

  it("fails when --failed has no failed.json", () =>
    pipe(
      { names: ["a"], command: "true", args: ["--failed"] },
      runApp,
      assertCode(1),
      assertOutput(/cannot read .*failed\.json: ENOENT/)
    ));
});
