import { assign, get, objOf, pipe, switchCase, tap } from "riocuru";
import { expect, isAt, take } from "./cursor.js";
import { toMapping } from "./mapping.js";
import {
  EMPTY,
  hasProperties,
  readAlias,
  toValue,
  withProperties,
} from "./node.js";
import { readDoubleQuoted, readFlowPlain, readSingleQuoted } from "./scalar.js";

// The collections like the ones of JSON: [a, b] and { a: 1 }

const SPACES = String.raw`(?:[ \t\n]|(?<![^ \t\n])#[^\n]*\n)*`;

const skipSpaces = take(new RegExp(SPACES, "y"));

const takeColon = take(new RegExp(`${SPACES}:`, "y"));

const isEmptyValue = isAt(new RegExp(`${SPACES}[,\\]}]`, "y"));

// A comma, or the end of the collection
const endItem = expect({
  regex: new RegExp(`${SPACES}(?:,${SPACES}|(?=[\\]}]))`, "y"),
  message: "a missing comma or bracket",
});

function* readItems({ cursor, end, readItem }) {
  skipSpaces(cursor);
  while (!take(end)(cursor)) {
    yield readItem(cursor);
    endItem(cursor);
  }
}

const readAfterSpaces = (cursor) =>
  pipe({ cursor }, get("cursor"), tap(skipSpaces), readFlowNode);

const readValue = switchCase(
  takeColon,
  switchCase(isEmptyValue, EMPTY, readAfterSpaces),
  undefined
);

// { key, value }, without a value when there is no colon
const readEntry = (cursor) =>
  pipe(cursor, readFlowNode, objOf("key"), (entry) =>
    pipe(cursor, readValue, objOf("value"), (value) => ({ ...entry, ...value }))
  );

const readMappingItem = pipe(
  readEntry,
  assign({ value: ({ value }) => value ?? EMPTY })
);

// [a, b: c] is [a, { b: c }]
const readSequenceItem = (cursor) =>
  pipe(
    cursor,
    readEntry,
    switchCase(
      get("value"),
      pipe((entry) => [entry], toMapping(cursor)),
      pipe(get("key"), toValue(cursor))
    )
  );

const readSequence = (cursor) =>
  pipe(
    { cursor, end: /\]/y, readItem: readSequenceItem },
    readItems,
    Array.from,
    objOf("value")
  );

const readMapping = (cursor) =>
  pipe(
    { cursor, end: /\}/y, readItem: readMappingItem },
    readItems,
    Array.from,
    toMapping(cursor),
    objOf("value")
  );

const open = (readCollection) => pipe(tap(take(/[[{]/y)), readCollection);

// A collection, or a text on a single node
const readFlowNode = switchCase(
  hasProperties,
  withProperties(readAfterSpaces),
  isAt(/\[/y),
  open(readSequence),
  isAt(/\{/y),
  open(readMapping),
  isAt(/"/y),
  readDoubleQuoted,
  isAt(/'/y),
  readSingleQuoted,
  isAt(/\*/y),
  readAlias,
  readFlowPlain
);

// What may start with one of ["'{[*
export const isFlowNode = isAt(/["'{[*]/y);

export { readFlowNode };
