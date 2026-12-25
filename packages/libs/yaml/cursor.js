import assert from "node:assert";
import {
  callProp,
  eq,
  first,
  isString,
  pipe,
  size,
  tap,
  unless,
} from "riocuru";

// The place in the text: { text, schema, position, anchors }
// The regular expressions are sticky: they match at the position.

export const createCursor = ({ text, schema }) => ({
  text,
  schema,
  position: 0,
  anchors: new Map(),
});

const lineNumber = pipe(
  ({ text, position }) => text.slice(0, position),
  callProp("split", "\n"),
  size
);

export const fail = (message) => (cursor) =>
  assert.fail(`YAML: ${message} at line ${lineNumber(cursor)}`);

const moveTo = (position) =>
  tap((regex) => {
    regex.lastIndex = position;
  });

export const isAt =
  (regex) =>
  ({ text, position }) =>
    pipe(regex, moveTo(position), callProp("test", text));

export const match =
  (regex) =>
  ({ text, position }) =>
    pipe(regex, moveTo(position), callProp("exec", text));

// Reads what matches, and goes after it. Returns null when nothing matches.
export const take = (regex) => (cursor) =>
  pipe(
    cursor,
    match(regex),
    unless(eq(null), first),
    tap.if(isString, ({ length }) => {
      cursor.position += length;
    })
  );

// Like take, but it is an error when nothing matches.
export const expect =
  ({ regex, message }) =>
  (cursor) =>
    take(regex)(cursor) ?? fail(message)(cursor);
