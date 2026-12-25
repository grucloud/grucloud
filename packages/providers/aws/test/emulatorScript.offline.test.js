import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { mkdtemp, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { describe, it } from "node:test";
import { promisify } from "node:util";
import { assign, forEach, identity, pipe, tap, tryCatch } from "riocuru";

const SCRIPT = path.join(
  import.meta.dirname,
  "../scripts/emulator/emulator.sh"
);

const PREFIX = path.join(tmpdir(), "emulator-script-");

const execute = promisify(execFile);

// Docker runs a container until it is removed. IS_BROKEN: the container stops at once.
const COMMANDS = {
  docker: `echo "docker $*" >> "$HOME/calls"
case "$1" in
  info) [ -f "$HOME/vm" ];;
  image) [ -f "$HOME/image" ];;
  build) cat > /dev/null; touch "$HOME/image";;
  run) [ "$IS_BROKEN" ] || touch "$HOME/running";;
  rm) rm -f "$HOME/running";;
  inspect) if [ -f "$HOME/running" ]; then echo true; else echo false; fi;;
  logs) echo "out of memory";;
esac`,
  colima: `case "$1" in
  list) echo "{\\"name\\":\\"default\\",\\"status\\":\\"Stopped\\",\\"cpus\\":2,\\"memory\\":$VM_MEMORY,\\"disk\\":1}";;
  start) echo "colima $*" >> "$HOME/calls"; touch "$HOME/vm";;
esac`,
  // IS_USED: another emulator listens on the port
  curl: '[ "$IS_USED" ] || [ -f "$HOME/running" ]',
};

const writeCommand =
  (root) =>
  ([name, text]) =>
    writeFile(path.join(root, name), `#!/bin/sh\n${text}\n`, { mode: 0o755 });

const createRoot = pipe(
  () => mkdtemp(PREFIX),
  tap((root) => pipe(COMMANDS, Object.entries, forEach(writeCommand(root))))
);

const GIB = 1024 ** 3;

const EIGHT_GIB = `${8 * GIB}`;

const runScript = ({ root, args, env }) =>
  execute(SCRIPT, args, {
    env: {
      HOME: root,
      PATH: `${root}${path.delimiter}/usr/bin${path.delimiter}/bin`,
      VM_MEMORY: `${2 * GIB}`,
      ...env,
    },
  });

// run({ args, env }) => { root, result }
const run = pipe(
  assign({ root: createRoot }),
  assign({ result: tryCatch(runScript, identity) })
);

const runAgain = (args) =>
  pipe(assign({ args }), assign({ result: tryCatch(runScript, identity) }));

const assertOutput = (expected) =>
  tap(({ result: { stdout, stderr } }) =>
    assert.match(`${stdout}${stderr}`, expected)
  );

const assertCode = (code) =>
  tap(({ result }) => assert.equal(result.code, code));

const assertMatch = (expected) => (actual) => assert.match(actual, expected);

const readCalls = ({ root }) => readFile(path.join(root, "calls"), "utf-8");

const assertCalls = (expected) => tap(pipe(readCalls, assertMatch(expected)));

const countCalls = ({ pattern, count }) =>
  tap(
    pipe(readCalls, (calls) =>
      assert.equal([...calls.matchAll(pattern)].length, count)
    )
  );

describe("emulator.sh", () => {
  it("starts the emulator, for this computer only", () =>
    pipe(
      { args: ["start"] },
      run,
      assertCode(undefined),
      assertOutput(/listens on https:\/\/127\.0\.0\.1:9297/),
      assertCalls(/docker build -t aws-emulator -\n/),
      assertCalls(/docker run .* -p 127\.0\.0\.1:9297:9297 .* -p 9297\n/)
    ));

  it("gives enough memory to colima", () =>
    pipe({ args: ["start"] }, run, assertCalls(/colima start --memory 3\n/)));

  it("does not shrink colima", () =>
    pipe(
      { args: ["start"], env: { VM_MEMORY: EIGHT_GIB } },
      run,
      assertCalls(/colima start\n/)
    ));

  it("does not start it twice", () =>
    pipe(
      { args: ["start"] },
      run,
      runAgain(["start"]),
      assertCode(undefined),
      countCalls({ pattern: /docker run/g, count: 1 }),
      countCalls({ pattern: /docker build/g, count: 1 })
    ));

  it("uses the emulator which already listens on the port", () =>
    pipe(
      { args: ["start"], env: { IS_USED: "1" } },
      run,
      assertCode(undefined),
      assertOutput(/listens on/),
      countCalls({ pattern: /docker run/g, count: 0 })
    ));

  it("stops the emulator", () =>
    pipe(
      { args: ["start"] },
      run,
      runAgain(["stop"]),
      assertCode(undefined),
      assertCalls(
        /docker stop aws-emulator-9297\ndocker rm aws-emulator-9297\n/
      )
    ));

  it("only stops its own container", () =>
    pipe(
      { args: ["stop"] },
      run,
      assertCode(1),
      assertOutput(/aws-emulator-9297 is not running/)
    ));

  it("shows the logs when the emulator stops", () =>
    pipe(
      { args: ["start"], env: { IS_BROKEN: "1" } },
      run,
      assertCode(1),
      assertOutput(/does not answer on port 9297:\nout of memory/)
    ));

  it("prints the variables for the port", () =>
    pipe(
      { args: ["env", "9298"] },
      run,
      assertOutput(/^unset .*AWS_PROFILE\n/),
      assertOutput(/export AWS_ENDPOINT_URL="https:\/\/127\.0\.0\.1:9298"/),
      assertOutput(/emulator\/9298\/emulator_credentials"/)
    ));

  it("refuses a port which is not a number", () =>
    pipe(
      { args: ["start", "abc"] },
      run,
      assertCode(1),
      assertOutput(/^usage: /)
    ));
});
