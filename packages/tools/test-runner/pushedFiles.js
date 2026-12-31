import { execFile } from "node:child_process";
import { promisify } from "node:util";
import {
  and,
  filterOut,
  flatMap,
  get,
  isEmpty,
  map,
  match,
  not,
  pipe,
  split,
  switchCase,
  tryCatch,
  uniq,
} from "riocuru";

const execute = promisify(execFile);

// A push may change thousands of files
const MAX_OUTPUT = 64 * 1024 ** 2;

const runGit = ({ cwd, args }) =>
  pipe(
    () => execute("git", args, { cwd, maxBuffer: MAX_OUTPUT }),
    get("stdout")
  )();

const toLines = pipe(split("\n"), filterOut(isEmpty));

// "refs/heads/main <commit> refs/heads/main <the one of the remote>"
const parseRef = pipe(split(" "), ([, local, , remote]) => ({ local, remote }));

// Git writes zeros for a branch which is deleted, or which the remote does not have
const isNone = match(/^0+$/);

const isKnown = tryCatch(
  pipe(
    ({ cwd, remote }) => ({
      cwd,
      args: ["cat-file", "-e", `${remote}^{commit}`],
    }),
    runGit,
    () => true
  ),
  () => false
);

const MAIN = "origin/main";

// A new branch is compared to main, and so is a commit of the remote which is not here
const findBase = switchCase(
  and(not(pipe(get("remote"), isNone)), isKnown),
  get("remote"),
  () => MAIN
);

const listChanged = ({ cwd, local, remote }) =>
  pipe(
    { cwd, remote },
    findBase,
    (base) => ({ cwd, args: ["diff", "--name-only", `${base}...${local}`] }),
    runGit,
    toLines
  );

// listPushedFiles({ cwd, refs: what git gives to the hook pre-push }) => the files which change
export const listPushedFiles = ({ cwd, refs }) =>
  pipe(
    refs,
    toLines,
    map(parseRef),
    filterOut(pipe(get("local"), isNone)),
    flatMap(({ local, remote }) => listChanged({ cwd, local, remote })),
    uniq
  );
