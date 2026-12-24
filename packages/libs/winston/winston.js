import {
  all,
  applyTo,
  callProp,
  filter,
  forEach,
  get,
  lte,
  map,
  pipe,
  pluck,
  switchCase,
} from "riocuru";
import { openFile } from "./file.js";

// The lower, the more important
const SEVERITIES = { error: 0, info: 1, debug: 2 };

const PREFIX_WIDTH = 12;

// The local time: 09:07:28.864
const formatTime = pipe(
  all([
    pipe(callProp("toTimeString"), callProp("slice", 0, 8)),
    pipe(callProp("getMilliseconds"), String, callProp("padStart", 3, "0")),
  ]),
  callProp("join", ".")
);

const toWriter = switchCase(
  get("filename"),
  pipe(get("filename"), openFile),
  ({ stream }) =>
    (text) =>
      stream.write(text)
);

const openOutputs = map(all({ level: get("level"), write: toWriter }));

const accepts = (level) =>
  pipe(get("level"), (outputLevel) =>
    lte(SEVERITIES[level], SEVERITIES[outputLevel])()
  );

// The messages are joined by a comma.
const formatLine = ({ level, prefix, messages }) =>
  `${formatTime(new Date())} ${level.padEnd(5)}: ${prefix.padEnd(
    PREFIX_WIDTH
  )} ${messages}\n`;

const createLog =
  (level) =>
  ({ outputs, prefix }) =>
    pipe(
      outputs,
      filter(accepts(level)),
      pluck("write"),
      (writers) =>
        (...messages) =>
          pipe({ level, prefix, messages }, formatLine, (line) =>
            pipe(writers, forEach(applyTo(line)))
          )
    );

const createLogs = all({
  error: createLog("error"),
  info: createLog("info"),
  debug: createLog("debug"),
});

// createLogger({ outputs })({ prefix }) => { error, info, debug }
// An output is { filename, level } or { stream, level }: it gets the logs of this level and of the more important ones.
export const createLogger = pipe(
  get("outputs"),
  openOutputs,
  (outputs) =>
    ({ prefix = "" }) =>
      createLogs({ outputs, prefix })
);
