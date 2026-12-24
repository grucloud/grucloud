import {
  callProp,
  filter,
  flatMap,
  get,
  isEmpty,
  isObject,
  last,
  lt,
  map,
  objOf,
  pipe,
  pluck,
  prepend,
  append,
  reduce,
  size,
  unless,
  when,
} from "riocuru";
import { padEnd, styleLines, truncate, wrapLine } from "./text.js";

const repeat = (character) => (count) => character.repeat(count);

// A space on each side of the content
const PADDING = 2;

// The character that has a line in each of the given directions
const BOX = {
  "down right": "┌",
  "down left right": "┬",
  "down left": "┐",
  "up down right": "├",
  "up down left right": "┼",
  "up down left": "┤",
  "up right": "└",
  "up left right": "┴",
  "up left": "┘",
  "left right": "─",
};

const toCell = pipe(
  unless(isObject, objOf("content")),
  ({ content, colSpan = 1 }) => ({ content: String(content ?? ""), colSpan })
);

// Each cell starts at the column where the previous one ends.
const placeCells = reduce(
  (cells, { content, colSpan }) =>
    pipe(cells, last, get("end", 0), (start) => [
      ...cells,
      { content, start, end: start + colSpan },
    ]),
  []
);

// The columns of a cell and the vertical lines between them
const innerWidth = reduce(
  (total, colWidth) => total + 1 + colWidth,
  -1 - PADDING
);

const toLines = ({ width, wordWrap }) =>
  pipe(
    callProp("split", "\n"),
    when(() => wordWrap, flatMap(wrapLine(width))),
    styleLines,
    map(pipe(truncate(width), padEnd(width)))
  );

const layoutCell =
  ({ colWidths, wordWrap }) =>
  ({ content, start, end }) =>
    pipe(colWidths, callProp("slice", start, end), innerWidth, (width) => ({
      end,
      blank: padEnd(width)(""),
      lines: pipe(content, toLines({ width, wordWrap })),
    }));

const layoutRow = (options) =>
  pipe(map(toCell), placeCells, map(layoutCell(options)));

const lineAt =
  (index) =>
  ({ lines, blank }) =>
    lines[index] ?? blank;

const drawLine = (cells) => (index) =>
  pipe(
    cells,
    map(lineAt(index)),
    callProp("join", " │ "),
    prepend("│ "),
    append(" │")
  );

const drawRow = (cells) =>
  pipe(
    cells,
    map(pipe(get("lines"), size)),
    (heights) => Math.max(...heights),
    (length) => Array.from({ length }, (_, index) => index),
    map(drawLine(cells))
  );

// The columns where a row has a vertical line: [0, 1, 3] when its second cell spans two columns
const toEdges = pipe(pluck("end"), (ends) => [0, ...ends]);

const drawCorner =
  ({ above, below, colWidths }) =>
  (column) =>
    pipe(
      [
        { direction: "up", isDrawn: () => above.includes(column) },
        { direction: "down", isDrawn: () => below.includes(column) },
        { direction: "left", isDrawn: lt(0, column) },
        { direction: "right", isDrawn: lt(column, size(colWidths)) },
      ],
      filter(({ isDrawn }) => isDrawn()),
      pluck("direction"),
      callProp("join", " "),
      (directions) => pipe(BOX, get([directions]))
    );

// The horizontal line between two rows, given their vertical lines
const drawBorder = ({ above, below, colWidths }) =>
  pipe(
    [...colWidths, 0],
    map(repeat("─")),
    Object.entries,
    map(([column, line]) =>
      pipe(
        column,
        Number,
        drawCorner({ above, below, colWidths }),
        append(line)
      )
    ),
    callProp("join", "")
  );

const drawRows =
  ({ colWidths }) =>
  (rows) =>
    pipe(rows, map(toEdges), (edges) => [
      ...rows.flatMap((row, index) => [
        drawBorder({
          above: edges[index - 1] ?? [],
          below: edges[index],
          colWidths,
        }),
        ...drawRow(row),
      ]),
      drawBorder({ above: last(edges), below: [], colWidths }),
    ]);

// drawTable({ colWidths, wordWrap })(rows) => text
// A row is an array of cells, and a cell is { content, colSpan } or its content alone.
export const drawTable = ({ colWidths, wordWrap = false }) =>
  pipe(
    colWidths,
    // A narrow terminal can leave no room for a column.
    map((colWidth) => Math.max(1, colWidth)),
    (colWidths) =>
      pipe(
        map(layoutRow({ colWidths, wordWrap })),
        unless(isEmpty, drawRows({ colWidths })),
        callProp("join", "\n")
      )
  );
