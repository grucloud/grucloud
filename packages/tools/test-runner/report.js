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
  pick,
  pipe,
  prepend,
  size,
  switchCase,
  tap,
  join,
  match,
  split,
  trim,
} from "riocuru";
import { cleanupText, formatSeconds } from "./display.js";
import { toDurations } from "./durations.js";
import { readLog } from "./log.js";

// "10:54:45.473 error: Common       ValidationException: ..."
const GC_ERROR = /^[\d:.]+ error: \S+ +(\S.*)$/m;

const lastLine = pipe(
  split(/\r?\n/),
  map(trim),
  filterOut(isEmpty),
  last
);

// The first error of gc is the cause. The last line is often a line of a stack.
const readReason = pipe(
  get("log"),
  readLog,
  all({ error: pipe(match(GC_ERROR), get("1")), lastLine }),
  ({ error, lastLine }) => error ?? lastLine
);

const failureLines = pipe(
  all({
    title: ({ name, profile, reason, seconds, ...result }) =>
      `  ✖ ${name} [${profile}]: ${reason}, after ${formatSeconds(
        seconds
      )}${cleanupText(result)}`,
    logged: readReason,
    log: get("log"),
    cleanupLog: switchCase(
      eq(get("cleanup.status"), "failed"),
      get("cleanup.log"),
      undefined
    ),
  }),
  ({ title, logged = "(no output)", log, cleanupLog }) =>
    pipe(
      [logged, log, cleanupLog],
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

const countLine = ({ passed, failed, notRun, skipped, seconds }) =>
  `${size(passed)} passed, ${size(failed)} failed, ${size(
    notRun
  )} not run, ${size(skipped)} skipped, in ${formatSeconds(seconds)}`;

const nameLine = ({ name }) => `  - ${name}`;

const toLines = pipe(
  all({
    passed: withStatus("passed"),
    failed: withStatus("failed"),
    notRun: withStatus("not run"),
    skipped: withStatus("skipped"),
    dropped: get("dropped"),
    seconds: get("seconds"),
  }),
  all([
    pipe(get("failed"), flatMap(failureLines), withTitle("Failed:")),
    pipe(get("notRun"), map(nameLine), withTitle("Not run:")),
    pipe(
      get("dropped"),
      map(droppedLine),
      withTitle("Profiles which stopped working:")
    ),
    (input) => ["", countLine(input)],
  ]),
  callProp("flat")
);

const toJson = (content) => JSON.stringify(content, null, 2);

const writeTo = (file) => (text) => writeFile(file, text);

const writeJson = (file) => pipe(toJson, writeTo(file));

export const FAILED_FILE = "failed.json";

const toFailed = pipe(
  get("results"),
  filter(eq(get("status"), "failed")),
  map(pick(["name", "directory"]))
);

// Writes results.json, durations.json, and failed.json, and shows what did not pass.
export const report = ({ logs, ...outcome }) =>
  pipe(
    outcome,
    tap(writeJson(path.join(logs, "results.json"))),
    tap(
      pipe(
        get("results"),
        toDurations,
        writeJson(path.join(logs, "durations.json"))
      )
    ),
    tap(pipe(toFailed, writeJson(path.join(path.dirname(logs), FAILED_FILE)))),
    toLines,
    join("\n"),
    tap(console.log),
    tap(() => console.log(`Logs: ${logs}`))
  );
