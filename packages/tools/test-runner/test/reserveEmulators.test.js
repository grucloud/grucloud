import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import path from "node:path";
import { describe, it } from "node:test";
import { callProp, map, pipe, tap } from "riocuru";
import {
  reserveEmulators,
  toReservedPort,
} from "../emulator/reserveEmulators.js";

const MODULE = path.join(
  import.meta.dirname,
  "../emulator/reserveEmulators.js"
);

// Another run, which uses the emulators until it is killed
const SCRIPT = `
const { reserveEmulators } = await import(process.argv[1]);
await reserveEmulators(process.argv.slice(2));
console.log("reserved");
setInterval(() => undefined, 1000);
`;

const waitForOutput = ({ stdout }) => once(stdout, "data");

const spawnRun = (ports) =>
  spawn(
    process.execPath,
    ["--input-type=module", "--eval", SCRIPT, MODULE, ...ports],
    { stdio: ["ignore", "pipe", "inherit"] }
  );

const killRun = callProp("kill", "SIGKILL");

const waitForClose = (child) => once(child, "close");

// The other run uses the ports "used" while this one reserves "wanted"
const reserveWhileUsed = ({ t, used, wanted }) =>
  pipe(
    used,
    spawnRun,
    tap((child) => t.after(() => killRun(child))),
    waitForOutput,
    () => wanted,
    reserveEmulators
  );

const reserveAfterKill = (ports) =>
  pipe(
    ports,
    spawnRun,
    tap(waitForOutput),
    tap(killRun),
    waitForClose,
    () => ports,
    reserveEmulators
  );

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

// Not the ports of the real emulators: a run may use them
describe("reserveEmulators", () => {
  it("reserves a valid port for each emulator", () =>
    pipe(
      ["9297", "39151", "39152", "65535"],
      map(toReservedPort),
      assertEqual([19297, 49151, 19152, 45535])
    ));

  it("fails when another run uses one of the emulators", (t) =>
    assert.rejects(
      reserveWhileUsed({
        t,
        used: ["21401", "21402"],
        wanted: ["21402", "21403"],
      }),
      /The emulator on port 21402 is used by another run/
    ));

  it("accepts other emulators", (t) =>
    reserveWhileUsed({ t, used: ["21404"], wanted: ["21405"] }));

  it("frees the emulators of a run which is killed", () =>
    reserveAfterKill(["21406"]));
});
