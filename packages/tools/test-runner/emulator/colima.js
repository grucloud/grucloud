import { execFile, spawn } from "node:child_process";
import { once } from "node:events";
import { promisify } from "node:util";
import {
  callProp,
  eq,
  filterOut,
  find,
  first,
  get,
  isEmpty,
  lte,
  map,
  pipe,
  switchCase,
  tryCatch,
  unless,
} from "riocuru";

// The virtual machine of Docker on macOS: https://github.com/abiosoft/colima

const GIB = 1024 ** 3;

const execute = promisify(execFile);

const rejectWith = pipe(Error, (error) => Promise.reject(error));

const listMachines = () => execute("colima", ["list", "--json"]);

// One JSON per line
const readMemory = pipe(
  listMachines,
  get("stdout"),
  callProp("split", "\n"),
  filterOut(isEmpty),
  map(JSON.parse),
  find(eq(get("name"), "default")),
  get("memory", 0)
);

const runStart = (args) =>
  spawn("colima", ["start", ...args], { stdio: "inherit" });

const waitForClose = (child) => once(child, "close");

const isMissing = eq(get("code"), "ENOENT");

// startColima({ memory: 3 }), in GiB. A machine which has more memory keeps it.
export const startColima = ({ memory }) =>
  pipe(
    {},
    tryCatch(
      pipe(
        readMemory,
        switchCase(
          lte(memory * GIB),
          () => [],
          () => ["--memory", `${memory}`]
        ),
        runStart,
        waitForClose,
        first,
        unless(
          eq(0),
          pipe(() => "colima does not start, see above", rejectWith)
        )
      ),
      switchCase(
        isMissing,
        pipe(
          () =>
            "Docker is not running, and colima is not installed. On macOS: brew install colima docker",
          rejectWith
        ),
        (error) => Promise.reject(error)
      )
    )
  );
