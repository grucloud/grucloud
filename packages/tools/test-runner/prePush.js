#!/usr/bin/env node
// The git hook pre-push: runs the examples of the AWS services which change, on the AWS Emulator.
//
// Without Docker, or when an emulator is already used, the push goes on without them.
// "git push --no-verify" skips the hook.
import { spawn } from "node:child_process";
import { once } from "node:events";
import { readdir } from "node:fs/promises";
import path from "node:path";
import { text } from "node:stream/consumers";
import {
  all,
  assign,
  filterOut,
  first,
  get,
  isEmpty,
  join,
  not,
  pipe,
  size,
  startsWith,
  switchCase,
  tap,
  tryCatch,
  isNotEmpty,
} from "riocuru";
import { findDocker } from "@grucloud/docker-client/findDocker.js";
import { readConfigExclude } from "./config.js";
import { listRunning } from "./emulator/emulators.js";
import { findExamples } from "./findExamples.js";
import { listPushedFiles } from "./pushedFiles.js";
import { selectServices } from "./selectServices.js";

const REPOSITORY = path.join(import.meta.dirname, "../../..");

const EXAMPLES = path.join(REPOSITORY, "examples/aws");

const RUNNER = path.join(import.meta.dirname, "TestRunnerApp.js");

// Not with the logs of the other runs: --failed reads the last one
const LOGS = path.join(import.meta.dirname, "logs", "pre-push");

const say = (message) => () => console.log(`pre-push: ${message}`);

const readFiles = pipe(
  all({ cwd: () => REPOSITORY, refs: () => text(process.stdin) }),
  listPushedFiles
);

const readServices = pipe(
  all({ files: get("files"), directories: () => readdir(EXAMPLES) }),
  selectServices
);

// The ones which cannot work on the emulator are excluded
const listExamples = pipe(
  all({
    root: () => EXAMPLES,
    services: get("services"),
    exclude: pipe(() => ({ emulator: ["auto"] }), readConfigExclude),
    withExpensive: () => true,
  }),
  findExamples,
  get("examples")
);

// Git gives its directory to the hooks: the examples must not use it
const toEnv = pipe(
  Object.entries,
  filterOut(pipe(first, startsWith("GIT_"))),
  Object.fromEntries
);

const waitForClose = (child) => once(child, "close");

const runExamples = ({ services }) =>
  pipe(
    [
      RUNNER,
      "--command",
      "npm t",
      "--emulator",
      "auto",
      "--logs",
      LOGS,
      "--services",
      ...services,
    ],
    (args) =>
      spawn(process.execPath, args, {
        cwd: import.meta.dirname,
        env: toEnv(process.env),
        stdio: ["ignore", "inherit", "inherit"],
      }),
    waitForClose,
    first,
    (code) => {
      process.exitCode = code ?? 1;
    }
  );

const sayServices = ({ services, examples }) =>
  pipe(services, join(", "), (names) =>
    say(`${size(examples)} examples of ${names} on the AWS Emulator`)()
  );

const sayFailed = tap.if(
  () => process.exitCode,
  say(
    "the examples failed, nothing is pushed. To push anyway: git push --no-verify"
  )
);

const runWithDocker = pipe(
  assign({ docker: () => findDocker() }),
  switchCase(
    not(get("docker")),
    say("WARNING: Docker does not run, the examples are not tested"),
    pipe(get("docker"), listRunning, isNotEmpty),
    say(
      "WARNING: an AWS Emulator is already used, the examples are not tested"
    ),
    pipe(tap(sayServices), runExamples, sayFailed)
  )
);

const main = pipe(
  () => ({}),
  assign({ files: readFiles }),
  assign({ services: readServices }),
  switchCase(
    pipe(get("services"), isEmpty),
    undefined,
    pipe(
      assign({ examples: listExamples }),
      switchCase(
        pipe(get("examples"), isEmpty),
        say("no example of these services works on the AWS Emulator"),
        runWithDocker
      )
    )
  )
);

tryCatch(main, ({ message }) => {
  console.error(`pre-push: ${message}`);
  process.exitCode = 1;
})();
