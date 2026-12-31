#!/usr/bin/env node
// Releases the packages of the repository from an up-to-date main branch.
//
// Usage: pnpm release <major|minor|patch|x.y.z> [--dry-run]
//
// - lint and all the offline tests run first, at the same time: a failure changes nothing;
// - then all the examples of AWS run on the AWS Emulator, with Docker: a failure changes nothing;
// - version.mjs raises the versions, commits and tags;
// - main and the tag are pushed together, and the tag starts .github/workflows/publish.yml.
//
// --dry-run only shows the next version.
import assert from "node:assert/strict";
import { execFile, spawn } from "node:child_process";
import { once } from "node:events";
import path from "node:path";
import { promisify } from "node:util";
import {
  append,
  eq,
  filterOut,
  first,
  get,
  includes,
  pipe,
  slice,
  tap,
  trim,
  tryCatch,
  unless,
} from "riocuru";

const ROOT = path.resolve(import.meta.dirname, "..");

const capture = promisify(execFile);

const git = (...args) =>
  pipe(() => capture("git", args, { cwd: ROOT }), get("stdout"), trim);

const waitForClose = (child) => once(child, "close");

const execute = (...[program, ...args]) =>
  pipe(
    () => spawn(program, args, { cwd: ROOT, stdio: "inherit" }),
    waitForClose,
    first,
    (code) => assert.equal(code, 0, `${program} ${args.join(" ")} failed`)
  );

const version = (args) => execute("node", "scripts/version.mjs", ...args)();

const expect = ({ expected, message }) =>
  tap((value) => assert.equal(value, expected, message));

const checkBranch = pipe(
  git("branch", "--show-current"),
  expect({ expected: "main", message: "Release from main" })
);

const checkClean = pipe(
  git("status", "--porcelain"),
  expect({ expected: "", message: "Commit or stash your changes first" })
);

const checkUpToDate = pipe(
  git("fetch", "--quiet", "origin", "main"),
  git("rev-list", "--count", "HEAD..origin/main"),
  expect({ expected: "0", message: "Pull origin/main first" })
);

const runExamples = execute(
  "pnpm",
  "--filter",
  "@grucloud/test-runner",
  "run",
  "emulator"
);

// All the examples have just run: no need for the hook pre-push
const pushTag = pipe(git("describe", "--tags", "--exact-match"), (tag) =>
  execute(
    "git",
    "push",
    "--no-verify",
    "--atomic",
    "origin",
    "main",
    `refs/tags/${tag}`
  )()
);

const publish = pipe(
  tap(checkBranch),
  tap(checkClean),
  tap(checkUpToDate),
  tap(execute("pnpm", "run", "/^(lint|test)$/")),
  tap(runExamples),
  // The examples must not change what is released
  tap(checkClean),
  tap(version),
  tap(pushTag)
);

const DRY_RUN = "--dry-run";

// Shows the next version, or tells why it is not a valid one
const showVersion = pipe(filterOut(eq(DRY_RUN)), append(DRY_RUN), version);

const release = pipe(tap(showVersion), unless(includes(DRY_RUN), publish));

const main = tryCatch(release, ({ message }) => {
  console.error(message);
  process.exitCode = 1;
});

pipe(process.argv, slice(2), main);
