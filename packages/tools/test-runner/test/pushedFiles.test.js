import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { describe, it } from "node:test";
import { promisify } from "node:util";
import { all, assign, get, objOf, pipe, tap, trim } from "riocuru";
import { listPushedFiles } from "../pushedFiles.js";

const execute = promisify(execFile);

const PREFIX = path.join(tmpdir(), "pre-push-");

const NONE = "0".repeat(40);

const UNKNOWN = "1".repeat(40);

const IDENTITY = ["-c", "user.name=test", "-c", "user.email=test@example.com"];

const git =
  (...args) =>
  ({ cwd }) =>
    pipe(
      () => execute("git", [...IDENTITY, ...args], { cwd }),
      get("stdout"),
      trim
    )();

const commitFile = (name) =>
  pipe(
    tap(({ cwd }) => writeFile(path.join(cwd, name), name)),
    tap(git("add", name)),
    tap(git("commit", "--quiet", "--no-verify", "--message", name)),
    git("rev-parse", "HEAD")
  );

// main has "a" on the remote, then "b" and "c" are committed
const createRepository = pipe(
  () => PREFIX,
  mkdtemp,
  objOf("cwd"),
  tap(git("init", "--quiet")),
  assign({ a: commitFile("a") }),
  tap(git("update-ref", "refs/remotes/origin/main", "HEAD")),
  assign({ b: commitFile("b") }),
  assign({ c: commitFile("c") })
);

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

const checkFiles = ({ toRefs, expected }) =>
  pipe(
    createRepository,
    all({ cwd: get("cwd"), refs: toRefs }),
    listPushedFiles,
    assertEqual(expected)
  )();

describe("listPushedFiles", () => {
  [
    {
      title: "the commits that the remote does not have",
      toRefs: ({ b, c }) => `refs/heads/main ${c} refs/heads/main ${b}\n`,
      expected: ["c"],
    },
    {
      title: "a new branch, compared to main",
      toRefs: ({ c }) => `refs/heads/new ${c} refs/heads/new ${NONE}\n`,
      expected: ["b", "c"],
    },
    {
      title: "a commit of the remote which is not here, compared to main",
      toRefs: ({ c }) => `refs/heads/new ${c} refs/heads/new ${UNKNOWN}\n`,
      expected: ["b", "c"],
    },
    {
      title: "a branch which is deleted",
      toRefs: ({ c }) => `(delete) ${NONE} refs/heads/old ${c}\n`,
      expected: [],
    },
    { title: "nothing to push", toRefs: () => "", expected: [] },
  ].forEach(({ title, ...scenario }) => it(title, () => checkFiles(scenario)));
});
