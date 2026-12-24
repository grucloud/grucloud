import {
  all,
  and,
  assign,
  callProp,
  eq,
  filter,
  filterOut,
  flatMap,
  get,
  gt,
  gte,
  identity,
  isDeepEqual,
  isEmpty,
  isFunction,
  isObject,
  isString,
  keys,
  last,
  map,
  not,
  or,
  pipe,
  prepend,
  reduce,
  size,
  switchCase,
  unless,
  when,
} from "riocuru";
import { shortestEdit } from "./shortestEdit.js";

// Each function takes { from, to } and returns a pipe stage. As in all, a function selects its side from the input
// and any other value is used as is.

const isKind = (kind) => eq(get("kind"), kind);

// The items of a chunk on one side
const itemsOf =
  ({ items, side }) =>
  ({ start, end }) =>
    items.slice(start[side], end[side]);

const itemsOfKind =
  ({ kind, side }) =>
  ({ edit, [side]: items }) =>
    pipe(edit, filter(isKind(kind)), flatMap(itemsOf({ items, side })));

// diffArrays({ from, to }) => { removed: [item], added: [item] }
export const diffArrays = ({ from, to }) =>
  pipe(
    all({ from, to }),
    assign({
      edit: pipe(
        assign({
          equals:
            () =>
            ({ from, to }) =>
              isDeepEqual(from)(to),
        }),
        shortestEdit
      ),
    }),
    all({
      removed: itemsOfKind({ kind: "removed", side: "from" }),
      added: itemsOfKind({ kind: "added", side: "to" }),
    })
  );

// Each line keeps its line break.
const toLines = pipe(
  callProp("match", /[^\n]*\n|[^\n]+$/g),
  when(eq(null), () => [])
);

const joinItems = (sides) => pipe(itemsOf(sides), callProp("join", ""));

const sortKeys = (record) =>
  pipe(
    record,
    keys,
    callProp("toSorted"),
    map((key) => [key, record[key]]),
    Object.fromEntries
  );

const isRecord = and(isObject, not(or(Array.isArray, isFunction)));

const toJson = unless(isString, (value) =>
  JSON.stringify(
    value,
    (key, child) => pipe(child, when(isRecord, sortKeys)),
    2
  )
);

const withoutComma = callProp("replace", /,(?=[\r\n])/g, "");

// A line of the new text, or the old line when only that one ends with a comma
const joinLongest = ({ from, to }) =>
  pipe(
    all({
      old: itemsOf({ items: from, side: "from" }),
      lines: itemsOf({ items: to, side: "to" }),
    }),
    ({ old, lines }) =>
      pipe(
        lines,
        keys,
        map((index) => ({ old: old[index], line: lines[index] }))
      ),
    map(
      switchCase(
        gt(get("old.length"), get("line.length")),
        get("old"),
        get("line")
      )
    ),
    callProp("join", "")
  );

// diffJson({ from, to }) => [{ value, removed: true } | { value, added: true } | { value }]
// Compares the lines of the indented JSON, with sorted keys and without regard to the commas at the end of lines.
export const diffJson = ({ from, to }) =>
  pipe(
    all({ from, to }),
    map(pipe(toJson, toLines)),
    assign({
      edit: pipe(
        assign({
          equals: () =>
            eq(pipe(get("from"), withoutComma), pipe(get("to"), withoutComma)),
        }),
        shortestEdit
      ),
    }),
    ({ edit, from, to }) =>
      pipe(
        edit,
        map(
          switchCase(
            isKind("removed"),
            all({
              value: joinItems({ items: from, side: "from" }),
              removed: () => true,
            }),
            isKind("added"),
            all({
              value: joinItems({ items: to, side: "to" }),
              added: () => true,
            }),
            all({ value: joinLongest({ from, to }) })
          )
        )
      )
  );

const CONTEXT = 4;
const NO_NEWLINE = "\\ No newline at end of file";

const withSign = (sign) =>
  flatMap(
    switchCase(
      callProp("endsWith", "\n"),
      pipe(callProp("slice", 0, -1), prepend(sign), (line) => [line]),
      pipe(prepend(sign), (line) => [line, NO_NEWLINE])
    )
  );

// The lines around the changes. A long common chunk ends a hunk with its first lines and starts another one with
// its last lines.
const contextParts = pipe(
  switchCase(
    and(
      not(get("isFirst")),
      not(get("isLast")),
      pipe(get("lines"), size, gte(2 * CONTEXT))
    ),
    ({ lines }) => [lines],
    all([
      switchCase(
        get("isFirst"),
        () => [],
        pipe(get("lines"), callProp("slice", 0, CONTEXT))
      ),
      switchCase(
        get("isLast"),
        () => [],
        pipe(get("lines"), callProp("slice", -CONTEXT))
      ),
    ])
  ),
  map(withSign(" "))
);

const changedPart = ({ items, side, sign }) =>
  pipe(itemsOf({ items, side }), withSign(sign), (lines) => [lines]);

const partsOf = ({ from, to }) =>
  switchCase(
    isKind("removed"),
    changedPart({ items: from, side: "from", sign: "-" }),
    isKind("added"),
    changedPart({ items: to, side: "to", sign: "+" }),
    pipe(
      all({
        lines: itemsOf({ items: to, side: "to" }),
        isFirst: and(eq(get("start.from"), 0), eq(get("start.to"), 0)),
        isLast: and(
          eq(get("end.from"), from.length),
          eq(get("end.to"), to.length)
        ),
      }),
      contextParts
    )
  );

// The first part goes on with the last hunk, and each other part starts a hunk.
const joinParts = reduce(
  (hunks, [first, ...others]) => [
    ...hunks.slice(0, -1),
    [...last(hunks), ...first],
    ...others,
  ],
  [[]]
);

const isNewLine = not(
  or(callProp("startsWith", "-"), callProp("startsWith", "\\"))
);

// diffHunks({ from, to }) => [{ lines, newLines }]
// The changed lines of two texts, prefixed with - or +, and up to four lines around them.
export const diffHunks = ({ from, to }) =>
  pipe(
    all({ from, to }),
    map(toLines),
    assign({
      edit: pipe(
        assign({ equals: () => eq(get("from"), get("to")) }),
        shortestEdit
      ),
    }),
    ({ edit, from, to }) => pipe(edit, map(partsOf({ from, to }))),
    joinParts,
    filterOut(isEmpty),
    map(all({ lines: identity, newLines: pipe(filter(isNewLine), size) }))
  );
