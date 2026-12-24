import { styleText } from "node:util";
import {
  all,
  append,
  callProp,
  flatMap,
  get,
  identity,
  lt,
  map,
  pipe,
  prepend,
  size,
  unless,
} from "riocuru";

// Turns the spinners into the text to write on the terminal.

export const HIDE_CURSOR = "\x1b[?25l";
const SHOW_CURSOR = "\x1b[?25h";
const CLEAR_LINE_END = "\x1b[K";
const CURSOR_UP = "\x1b[A";
const CLEAR_BELOW = "\x1b[J";
const DEFAULT_COLUMNS = 95;

// The mark before the text, and their colors
const LOOKS = {
  succeed: { mark: "✓ ", markColor: "green", color: "green" },
  fail: { mark: "✖ ", markColor: "red", color: "red" },
  stopped: { mark: "", markColor: [], color: "gray" },
};

const toLook = ({ frame, status, color = [] }) => ({
  mark: `${frame} `,
  markColor: "greenBright",
  color,
  ...pipe(LOOKS, get([status])),
});

const paintText =
  ({ stream, color }) =>
  (text) =>
    styleText(color, text, { stream });

// The lines of a spinner: { line, markEnd, markColor, color }
const layoutSpinner =
  ({ frame, breakLines }) =>
  ({ text, status, color, indent = 0 }) =>
    pipe(
      { frame, status, color },
      toLook,
      ({ mark, ...colors }) => ({
        ...colors,
        prefix: mark.padStart(indent + size(mark)),
      }),
      ({ prefix, ...colors }) =>
        pipe(
          text,
          prepend(prefix),
          callProp("split", "\n"),
          breakLines,
          ([first, ...others]) => [
            { ...colors, line: first, markEnd: size(prefix) },
            ...others.map((line) => ({ ...colors, line, markEnd: 0 })),
          ]
        )
    );

const paintLine =
  ({ stream }) =>
  ({ line, markEnd, markColor, color }) =>
    pipe(
      line,
      all([
        pipe(
          callProp("slice", 0, markEnd),
          paintText({ stream, color: markColor })
        ),
        pipe(callProp("slice", markEnd), paintText({ stream, color })),
      ]),
      callProp("join", "")
    );

const paint = ({ frame, stream, breakLines }) =>
  pipe(
    flatMap(layoutSpinner({ frame, breakLines })),
    map(paintLine({ stream }))
  );

// The terminal must not break a line by itself: the cursor goes back up by the number of lines written.
const breakLine = (width) => (line) =>
  line.match(new RegExp(`[^]{1,${width}}`, "gu")) ?? [""];

// 0 and undefined are not a width.
const columnsOf = pipe(
  get("columns"),
  unless(lt(1), () => DEFAULT_COLUMNS)
);

// Draws the spinners over the previous frame, and goes back to their first line.
export const renderFrame = ({ frame, stream }) =>
  pipe(
    paint({
      frame,
      stream,
      breakLines: flatMap(breakLine(columnsOf(stream) - 1)),
    }),
    all([
      map(append(`${CLEAR_LINE_END}\n`)),
      CLEAR_BELOW,
      (lines) => CURSOR_UP.repeat(size(lines)),
    ]),
    callProp("flat"),
    callProp("join", "")
  );

// Draws the spinners for the last time, and leaves the cursor below them.
export const renderEnd = ({ stream }) =>
  pipe(
    paint({ frame: "", stream, breakLines: identity }),
    map(append("\n")),
    (lines) => [CLEAR_BELOW, ...lines, SHOW_CURSOR],
    callProp("join", "")
  );

// Without a terminal, writes the text of each spinner.
export const renderPlain = pipe(
  map(({ text }) => `- ${text}\n`),
  callProp("join", "")
);
