import { writeFile } from "node:fs/promises";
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
  prepend,
  size,
  switchCase,
  tap,
} from "riocuru";
import { cleanupText, formatSeconds } from "./display.js";
import { readLog } from "./log.js";

const lastLine = pipe(
  get("log"),
  readLog,
  callProp("split", /\r?\n/),
  map(callProp("trim")),
  filterOut(isEmpty),
  last
);

const failureLines = pipe(
  all({
    title: ({ name, profile, reason, seconds, ...result }) =>
      `  ✖ ${name} [${profile}]: ${reason}, after ${formatSeconds(
        seconds
      )}${cleanupText(result)}`,
    lastLine,
    log: get("log"),
    cleanupLog: switchCase(
      eq(get("cleanup.status"), "failed"),
      get("cleanup.log"),
      undefined
    ),
  }),
  ({ title, lastLine = "(no output)", log, cleanupLog }) =>
    pipe(
      [lastLine, log, cleanupLog],
      filter(Boolean),
      map(prepend("      ")),
      prepend([title])
    )
);

const droppedLine = ({ profile, reason, example }) =>
  `  ! ${profile}: ${reason}. ${example} may have left resources in its account`;

const withTitle = (title) =>
  switchCase(isEmpty, [], (lines) => ["", title, ...lines]);

const withStatus = (status) =>
  pipe(get("results"), filter(eq(get("status"), status)));

const countLine = ({ passed, failed, notRun, skipped }) =>
  `${size(passed)} passed, ${size(failed)} failed, ${size(
    notRun
  )} not run, ${size(skipped)} skipped`;

const nameLine = ({ name }) => `  - ${name}`;

const toLines = pipe(
  all({
    passed: withStatus("passed"),
    failed: withStatus("failed"),
    notRun: withStatus("not run"),
    skipped: withStatus("skipped"),
    dropped: get("dropped"),
  }),
  all([
    pipe(get("failed"), flatMap(failureLines), withTitle("Failed:")),
    pipe(get("notRun"), map(nameLine), withTitle("Not run:")),
    pipe(get("skipped"), map(nameLine), withTitle("Skipped by their tests:")),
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
