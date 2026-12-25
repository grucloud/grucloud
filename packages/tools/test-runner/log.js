import { readFile } from "node:fs/promises";
import { and, callProp, every, isEmpty, not, pipe, tryCatch } from "riocuru";

const COLORS = /\x1b\[[0-9;?]*[A-Za-z]/g;

const readUtf8 = (file) => readFile(file, "utf-8");

export const readLog = pipe(readUtf8, callProp("replace", COLORS, ""));

// The summaries of node --test: "ℹ pass 1" or "# pass 1"
const PASSED = /^(?:ℹ|#) pass \d+$/gm;

const isNone = callProp("endsWith", " pass 0");

// Whether the tests ran nothing, since they are all skipped.
// Any other command has no summary: it did run.
export const isSkipped = tryCatch(
  pipe(
    readLog,
    (text) => text.match(PASSED) ?? [],
    and(not(isEmpty), every(isNone))
  ),
  () => false
);
