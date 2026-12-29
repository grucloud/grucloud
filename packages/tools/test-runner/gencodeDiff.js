import { execFile } from "node:child_process";
import { writeFile } from "node:fs/promises";
import path from "node:path";
import { promisify } from "node:util";
import {
  all,
  eq,
  filter,
  get,
  isEmpty,
  join,
  map,
  pipe,
  size,
  switchCase,
  tap,
  tryCatch,
  unless,
} from "riocuru";
import { exists } from "./exists.js";

const execFileAsync = promisify(execFile);

const DIFF_FILE = "resources.diff";

// git diff --no-index exits 0 when identical, 1 when different (with stdout containing the diff).
const diffFiles = ({ original, generated }) =>
  tryCatch(
    pipe(
      () => execFileAsync("git", ["diff", "--no-index", "--", original, generated]),
      () => ""
    ),
    switchCase(eq(get("code"), 1), get("stdout"), "")
  )();

const diffExample = pipe(
  all({
    original: ({ directory }) => path.join(directory, "resources.js"),
    generated: ({ directory }) =>
      path.join(directory, "artifacts", "resources.js"),
  }),
  switchCase(pipe(get("generated"), exists), diffFiles, "")
);

export const collectGencodeDiffs = pipe(map.series(diffExample), filter(Boolean));

const saveAndPrint = ({ logs }) =>
  pipe(
    all({
      count: size,
      text: join("\n"),
      file: () => path.join(logs, DIFF_FILE),
    }),
    tap(({ file, text }) => writeFile(file, text)),
    tap(({ count, file, text }) => {
      console.log(
        `\nGenerated resources.js diffs (${count} example(s), saved to ${file}):\n`
      );
      console.log(text);
    })
  );

export const showGencodeDiffs = ({ outcome: { results }, logs }) =>
  pipe(results, collectGencodeDiffs, unless(isEmpty, saveAndPrint({ logs })));
