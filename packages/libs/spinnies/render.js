import { styleText } from "node:util";
import {
  all,
  append,
  assign,
  callProp,
  eq,
  filter,
  filterOut,
  flatMap,
  get,
  gt,
  identity,
  isEmpty,
  isIn,
  last,
  lt,
  map,
  pipe,
  prepend,
  reduce,
  size,
  switchCase,
  unless,
  when,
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

// The lines of a spinner: { line, markEnd, markColor, color, status, indent }
const layoutSpinner =
  ({ frame, breakLines }) =>
  ({ text, status, color, indent = 0 }) =>
    pipe(
      { frame, status, color },
      toLook,
      ({ mark, ...colors }) => ({
        ...colors,
        status,
        indent,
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

const paint = ({ frame, stream, breakLines, fitLines }) =>
  pipe(
    flatMap(layoutSpinner({ frame, breakLines })),
    fitLines,
    map(paintLine({ stream }))
  );

// The terminal must not break a line by itself: the cursor goes back up by the number of lines written.
const breakLine = (width) => (line) =>
  line.match(new RegExp(`[^]{1,${width}}`, "gu")) ?? [""];

// 0 and undefined are not a width.
const widthOf = pipe(
  get("columns"),
  unless(lt(1), () => DEFAULT_COLUMNS),
  (columns) => columns - 1
);

// 0 and undefined are not a height.
const rowsOf = pipe(
  get("rows"),
  unless(lt(0), () => Infinity)
);

// Which lines to keep first when the screen is too small, and how to name the others
const PRIORITIES = [
  { status: "spinning", label: "running" },
  { status: "fail", label: "failed" },
  { status: "waiting", label: "waiting" },
  { status: "succeed", label: "done" },
];

const linesAbove = (lines) => (line) => lines.slice(0, lines.indexOf(line));

const isLessIndented = ({ indent }) => pipe(get("indent"), gt(indent));

// The closest line above with a smaller indent
const parentOf = (lines) => (line) =>
  pipe(line, linesAbove(lines), filter(isLessIndented(line)), last);

// The line after the ones it belongs to: the name of the provider for instance
const toBranch = (lines) => (line) =>
  pipe(
    line,
    parentOf(lines),
    switchCase(isEmpty, [], (parent) => toBranch(lines)(parent)),
    append([line])
  );

// A branch is only kept when there is enough room for all its lines.
const pickLines = (count) => (lines) =>
  pipe(
    PRIORITIES,
    flatMap(({ status }) => pipe(lines, filter(eq(get("status"), status)))),
    map(toBranch(lines)),
    reduce(
      (kept, branch) =>
        pipe(
          branch,
          filterOut(isIn(kept)),
          (added) => [...kept, ...added],
          when(gt(size, count), () => kept)
        ),
      []
    )
  );

// "9 waiting, 4 done"
const summarize = (lines) =>
  pipe(
    PRIORITIES,
    map(({ status, label }) => ({
      count: pipe(lines, filter(eq(get("status"), status)), size),
      label,
    })),
    filter(get("count")),
    map(({ count, label }) => `${count} ${label}`),
    callProp("join", ", ")
  );

const toMoreText = ({ canScroll }) =>
  pipe(
    all({ count: size, summary: summarize }),
    ({ count, summary }) => `… ${count} more: ${summary}`,
    when(() => canScroll, append(" (↑↓ to scroll)"))
  );

const toStatusLine = ({ width }) =>
  pipe(callProp("slice", 0, width), (line) => ({
    line,
    markEnd: 0,
    markColor: [],
    color: "gray",
  }));

// Keeps the most useful lines, always in the same order, and tells what the others are.
const keepLines =
  ({ count, width, canScroll }) =>
  (lines) =>
    pipe(
      lines,
      pickLines(count),
      (kept) => [
        pipe(lines, filter(isIn(kept))),
        pipe(
          lines,
          filterOut(isIn(kept)),
          toMoreText({ canScroll }),
          toStatusLine({ width })
        ),
      ],
      callProp("flat")
    );

const toPositionText = ({ start, count, total }) =>
  `${start + 1}-${start + count} of ${total} (↑↓, esc to stop scrolling)`;

// The lines from the offset chosen by the user, which may be too far once the screen is resized
const scrollLines =
  ({ count, width, offset }) =>
  (lines) =>
    pipe(
      { count },
      assign({ total: () => size(lines) }),
      assign({ start: ({ total }) => Math.min(offset, total - count) }),
      all([
        ({ start }) => lines.slice(start, start + count),
        pipe(toPositionText, toStatusLine({ width })),
      ]),
      callProp("flat")
    );

// The last row of the screen is for the cursor, and the one before for the status line.
const countOf = (rows) => Math.max(rows - 2, 0);

// The cursor cannot go back above the top of the screen: a taller frame would leave
// a copy of its first lines in the scroll history, each time it is drawn.
const fitScreen = ({ rows, ...options }) =>
  unless(
    lt(size, rows),
    pipe(
      { ...options, count: countOf(rows) },
      switchCase(eq(get("offset"), undefined), keepLines, scrollLines)
    )
  );

const breakLinesOf = pipe(widthOf, breakLine, flatMap);

// The number of lines on a page, and the last offset: 0 when all the lines fit on the screen.
export const measure = ({ stream }) =>
  pipe(
    flatMap(layoutSpinner({ frame: " ", breakLines: breakLinesOf(stream) })),
    all({ total: size, rows: () => rowsOf(stream) }),
    switchCase(
      ({ total, rows }) => lt(total, rows)(),
      () => ({ page: 0, lastOffset: 0 }),
      ({ total, rows }) => ({
        page: countOf(rows),
        lastOffset: total - countOf(rows),
      })
    )
  );

// Draws the spinners over the previous frame, and goes back to their first line.
export const renderFrame = ({ frame, stream, offset, canScroll }) =>
  pipe(
    paint({
      frame,
      stream,
      breakLines: breakLinesOf(stream),
      fitLines: fitScreen({
        rows: rowsOf(stream),
        width: widthOf(stream),
        offset,
        canScroll,
      }),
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
    paint({ frame: "", stream, breakLines: identity, fitLines: identity }),
    map(append("\n")),
    (lines) => [CLEAR_BELOW, ...lines, SHOW_CURSOR],
    callProp("join", "")
  );

// Without a terminal, writes the text of each spinner.
export const renderPlain = pipe(
  map(({ text }) => `- ${text}\n`),
  callProp("join", "")
);
