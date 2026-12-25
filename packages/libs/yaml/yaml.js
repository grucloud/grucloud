import assert from "node:assert";
import {
  callProp,
  eq,
  first,
  get,
  gt,
  identity,
  or,
  pipe,
  size,
  switchCase,
  tap,
  unless,
} from "riocuru";
import { readAfter, readLines, skipEmptyLines } from "./block.js";
import { createCursor, expect, fail, isAt, take } from "./cursor.js";
import { toValue } from "./node.js";
import { DEFAULT_SCHEMA, JSON_SCHEMA } from "./schema.js";

const normalize = pipe(
  callProp("replace", /^\ufeff/, ""),
  callProp("replace", /\r\n?/g, "\n"),
  callProp("replace", /[^\n]$/, "$&\n")
);

const NOT_PRINTABLE =
  /[\0-\x08\x0b\x0c\x0e-\x1f\x7f-\x84\x86-\x9f\ufffe\uffff]/;

const checkCharacters = (cursor) =>
  pipe(
    cursor,
    get("text"),
    callProp("search", NOT_PRINTABLE),
    unless(eq(-1), (position) =>
      pipe({ ...cursor, position }, fail("a character that is not printable"))
    )
  );

const takeDirective = take(/%YAML [^\n]*\n(?:[ \t]*(?:#[^\n]*)?\n)*/y);
const takeMarker = take(/---(?=[ \t\n])/y);
const takeEnd = take(
  /(?:\.\.\.[ \t]*(?:(?<=[ \t])#[^\n]*)?\n(?:[ \t]*(?:#[^\n]*)?\n)*)+/y
);

const isStart = isAt(/---[ \t\n]|$/y);

const readAfterMarker = pipe(
  (cursor) => ({ cursor, indent: -1, allowsCollection: true }),
  readAfter
);

const readFirstLines = pipe((cursor) => ({ cursor, indent: -1 }), readLines);

const readRoot = switchCase(
  takeDirective,
  pipe(
    tap(expect({ regex: /---(?=[ \t\n])/y, message: "a missing ---" })),
    readAfterMarker
  ),
  takeMarker,
  readAfterMarker,
  readFirstLines
);

// "..." ends a document, and the next one may then start without "---".
const endDocument = switchCase(
  or(takeEnd, isStart),
  identity,
  fail("a wrong indentation")
);

const readDocument = (cursor) =>
  pipe(
    cursor,
    tap(({ anchors }) => anchors.clear()),
    readRoot,
    toValue(cursor),
    tap(() => endDocument(cursor))
  );

const isEnd = isAt(/$/y);

function* readDocuments(cursor) {
  skipEmptyLines(cursor);
  takeEnd(cursor);
  while (!isEnd(cursor)) {
    yield readDocument(cursor);
  }
}

const createReader = (schema) =>
  pipe(
    normalize,
    (text) => ({ text, schema }),
    createCursor,
    tap(checkCharacters),
    readDocuments,
    Array.from
  );

// loadAll(text) => the values of the documents
export const loadAll = createReader(DEFAULT_SCHEMA);

const onlyOne = pipe(
  tap.if(gt(size, 1), () => assert.fail("YAML: more than one document")),
  first
);

// load(text) => the value of the only document, or undefined when there is none
export const load = pipe(loadAll, onlyOne);

// loadJson(text) is like load, with only the types of JSON: no dates and no merge keys
export const loadJson = pipe(createReader(JSON_SCHEMA), onlyOne);
