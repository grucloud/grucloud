import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import {
  all,
  callProp,
  eq,
  filter,
  filterOut,
  flatMap,
  get,
  isEmpty,
  last,
  map,
  not,
  pipe,
  size,
  switchCase,
  tap,
} from "riocuru";
import { formatSeconds } from "./display.js";

const COLORS = /\x1b\[[0-9;?]*[A-Za-z]/g;

const readUtf8 = (file) => readFile(file, "utf-8");

const lastLine = pipe(
  get("log"),
  readUtf8,
  callProp("replace", COLORS, ""),
  callProp("split", /\r?\n/),
  map(callProp("trim")),
  filterOut(isEmpty),
  last
);

const failureLines = pipe(
  all({
    title: ({ name, profile, reason, seconds }) =>
      `  ✖ ${name} [${profile}]: ${reason}, after ${formatSeconds(seconds)}`,
    lastLine,
    log: get("log"),
  }),
  ({ title, lastLine = "(no output)", log }) => [
    title,
    `      ${lastLine}`,
    `      ${log}`,
  ]
);

const droppedLine = ({ profile, reason, example }) =>
  `  ! ${profile}: ${reason}. ${example} may have left resources in its account`;

const withTitle = (title) =>
  switchCase(isEmpty, [], (lines) => ["", title, ...lines]);

const withStatus = (status) =>
  pipe(get("results"), filter(eq(get("status"), status)));

const countLine = ({ passed, failed, notRun }) =>
  `${size(passed)} passed, ${size(failed)} failed, ${size(notRun)} not run`;

const toLines = pipe(
  all({
    passed: withStatus("passed"),
    failed: withStatus("failed"),
    notRun: withStatus("not run"),
    dropped: get("dropped"),
  }),
  all([
    pipe(get("failed"), flatMap(failureLines), withTitle("Failed:")),
    pipe(
      get("notRun"),
      map(({ name }) => `  - ${name}`),
      withTitle("Not run:")
    ),
    pipe(
      get("dropped"),
      map(droppedLine),
      withTitle("Profiles which stopped working:")
    ),
    (input) => ["", countLine(input)],
  ]),
  callProp("flat")
);

// Writes results.json next to the logs, and shows what did not pass.
export const report = ({ logs, ...outcome }) =>
  pipe(
    outcome,
    tap(() =>
      writeFile(
        path.join(logs, "results.json"),
        JSON.stringify(outcome, null, 2)
      )
    ),
    toLines,
    callProp("join", "\n"),
    tap((text) => console.log(text)),
    tap(() => console.log(`Logs: ${logs}`))
  );
