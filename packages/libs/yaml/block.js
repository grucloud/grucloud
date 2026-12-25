import {
  and,
  assign,
  eq,
  get,
  gt,
  includes,
  not,
  objOf,
  or,
  pipe,
  switchCase,
  tap,
} from "riocuru";
import { expect, fail, isAt, match, take } from "./cursor.js";
import { isFlowNode, readFlowNode } from "./flow.js";
import { toMapping } from "./mapping.js";
import { EMPTY, hasProperties, toValue, withProperties } from "./node.js";
import { isKey, readBlockText, readPlain, readPlainKey } from "./scalar.js";

// The collections made by the indentation.
// A reader starts at a content, and ends at the start of the next line that is not empty.
// `indent` is the indentation of the collection around the content, and `column` the place of the content.

export const skipEmptyLines = take(/(?:[ \t]*(?:(?<![^ \t\n])#[^\n]*)?\n)*/y);

const SPACES = / */y;
const LINE_END = /[ \t]*(?:(?<![^ \t\n])#[^\n]*)?\n/y;

const isLineEnd = isAt(LINE_END);

const endLine = pipe(
  tap(expect({ regex: LINE_END, message: "unexpected text" })),
  skipEmptyLines
);

// At the start of a line
export const isDocumentEnd = isAt(/(?:---|\.\.\.)[ \t\n]|$/y);
const isSequenceLine = isAt(/ *-[ \t\n]/y);

const columnOf = pipe(match(SPACES), get("0.length"));

// Is the next line in the collection at this column ?
const isNextItem = ({ cursor, column, isItem }) =>
  pipe(
    cursor,
    switchCase(
      isDocumentEnd,
      false,
      isAt(/ *\t/y),
      fail("a tab in the indentation"),
      gt(columnOf, column),
      fail("a wrong indentation"),
      and(eq(columnOf, column), isItem)
    )
  );

function* readItems({ cursor, column, readItem, isItem }) {
  yield readItem({ cursor, column });
  while (isNextItem({ cursor, column, isItem })) {
    take(SPACES)(cursor);
    yield readItem({ cursor, column });
  }
}

const onCursor = (test) => pipe(get("cursor"), test);

const readSequenceItem = ({ cursor, column }) =>
  pipe(
    cursor,
    tap(take(/-/y)),
    () => ({ cursor, indent: column, allowsCollection: true }),
    readAfter,
    toValue(cursor)
  );

const readSequence = ({ cursor, column }) =>
  pipe(
    { cursor, column, readItem: readSequenceItem, isItem: isSequenceLine },
    readItems,
    Array.from,
    objOf("value")
  );

const takeColon = expect({
  regex: /[ \t]*:(?=[ \t\n])/y,
  message: "a missing key",
});

const readFlowKey = (cursor) =>
  pipe(
    cursor,
    readFlowNode,
    tap(() => takeColon(cursor))
  );

const readKey = switchCase(isFlowNode, readFlowKey, readPlainKey);

const readEntry = ({ cursor, column }) =>
  pipe(cursor, readKey, (key) =>
    pipe(
      { cursor, indent: column, allowsSequence: true },
      readAfter,
      (value) => ({ key, value })
    )
  );

const readMapping = ({ cursor, column }) =>
  pipe(
    { cursor, column, readItem: readEntry, isItem: () => true },
    readItems,
    Array.from,
    toMapping(cursor),
    objOf("value")
  );

const readText = ({ cursor, indent }) =>
  pipe(
    { cursor, indent },
    switchCase(onCursor(isFlowNode), onCursor(readFlowNode), readPlain),
    tap(() => endLine(cursor))
  );

const readBlock = (params) =>
  pipe(
    params,
    readBlockText,
    tap(() => skipEmptyLines(params.cursor))
  );

const readWithProperties = ({ cursor, indent, allowsSequence }) =>
  pipe(
    cursor,
    withProperties(() => readAfter({ cursor, indent, allowsSequence }))
  );

const readContent = switchCase(
  and(get("allowsCollection"), onCursor(isAt(/-[ \t\n]/y))),
  readSequence,
  and(get("allowsCollection"), onCursor(isAt(/\?[ \t\n]/y))),
  pipe(get("cursor"), fail("a key with ? is not supported")),
  and(get("allowsCollection"), onCursor(isKey)),
  readMapping,
  onCursor(hasProperties),
  readWithProperties,
  onCursor(isAt(/[|>]/y)),
  readBlock,
  readText
);

// A sequence may have the same indentation as the key before it.
const isInside = ({ cursor, indent, allowsSequence }) =>
  pipe(
    cursor,
    and(
      not(isDocumentEnd),
      or(
        gt(columnOf, indent),
        and(() => allowsSequence, eq(columnOf, indent), isSequenceLine)
      )
    )
  );

// Reads the content of the next lines, from the start of the first one.
export const readLines = switchCase(
  isInside,
  ({ cursor, indent }) =>
    pipe(
      { cursor, indent, allowsCollection: true },
      assign({ column: () => take(SPACES)(cursor).length }),
      tap.if(onCursor(isAt(/\t/y)), () =>
        pipe(cursor, fail("a tab in the indentation"))
      ),
      readContent
    ),
  EMPTY
);

const currentColumn = ({ text, position }) =>
  position - text.lastIndexOf("\n", position - 1) - 1;

// Reads what follows a "-", a key, or the start of a document.
export const readAfter = ({
  cursor,
  indent,
  allowsCollection,
  allowsSequence,
}) =>
  pipe(
    cursor,
    take(/[ \t]*/y),
    (spaces) => ({
      cursor,
      indent,
      allowsSequence,
      // "- a: 1" is a mapping in a sequence, but not with a tab.
      allowsCollection: pipe(
        spaces,
        and(() => allowsCollection, not(includes("\t")))
      ),
      column: currentColumn(cursor),
    }),
    switchCase(
      onCursor(isLineEnd),
      pipe(tap(onCursor(endLine)), readLines),
      readContent
    )
  );
