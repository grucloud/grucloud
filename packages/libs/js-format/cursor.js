import assert from "node:assert";
import {
  callProp,
  eq,
  first,
  isString,
  last,
  pipe,
  size,
  tap,
  unless,
} from "riocuru";

// The place in the text: { text, position }
// The regular expressions are sticky: they match at the position.

export const createCursor = (text) => ({ text, position: 0 });

const linesBefore = pipe(
  ({ text, position }) => text.slice(0, position),
  callProp("split", "\n")
);

const describePlace = pipe(
  linesBefore,
  (lines) => `line ${size(lines)}, column ${size(last(lines)) + 1}`
);

export const fail = (message) => (cursor) =>
  assert.fail(
    new SyntaxError(`JavaScript: ${message} at ${describePlace(cursor)}`)
  );

const moveTo = (position) =>
  tap((regex) => {
    regex.lastIndex = position;
  });

export const isAt =
  (regex) =>
  ({ text, position }) =>
    pipe(regex, moveTo(position), callProp("test", text));

const match =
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

export const isAtEnd = isAt(/\s*$/y);

export const skipSpaces = take(/\s*/y);

// Like take, but it is an error when nothing matches.
export const expect =
  ({ regex, name }) =>
  (cursor) =>
    take(regex)(cursor) ?? fail(`expected ${name}`)(cursor);
