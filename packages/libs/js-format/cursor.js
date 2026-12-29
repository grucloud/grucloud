import assert from "node:assert";
import {
  all,
  and,
  callProp,
  match as matchRe,
  eq,
  first,
  get,
  includes,
  isString,
  last,
  lte,
  or,
  pipe,
  size,
  tap,
  unless,
  split,
} from "riocuru";

// The place in the text: { text, position, comments }
// The regular expressions are sticky: they match at the position.

export const createCursor = (text) => ({ text, position: 0, comments: [] });

export const save = all({
  position: get("position"),
  comments: pipe(get("comments"), size),
});

export const restore = (mark) =>
  tap((cursor) => {
    cursor.position = mark.position;
    cursor.comments.length = mark.comments;
  });

const linesBefore = pipe(
  ({ text, position }) => text.slice(0, position),
  split("\n")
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

const isCommentStart = isAt(/\/[/*]/y);
const isLineBreakBefore = isAt(/[^\S\n]*\n/y);
const isEmptyLineAfter = isAt(/[^\S\n]*\n[^\S\n]*\n/y);

const isAfterEmptyLine = ({ text, position }) =>
  /\n[^\S\n]*\n[^\S\n]*$/.test(
    text.slice(Math.max(0, position - 200), position)
  );

export const isAtLineStart = ({ text, position }) =>
  pipe(
    position,
    or(
      eq(0),
      pipe(
        (start) => text.slice(text.lastIndexOf("\n", start - 1) + 1, start),
        matchRe(/^[^\S\n]*$/),
        Boolean
      )
    )
  );

const readInlineComment = (cursor) =>
  pipe(
    cursor,
    all({
      start: get("position"),
      isLineStart: isAtLineStart,
      isAfterEmptyLine,
      raw: pipe(
        take(/\/\/[^\n]*|\/\*[^]*?\*\//y),
        unless(
          isString,
          pipe(() => cursor, fail("expected the end of the comment"))
        )
      ),
      end: get("position"),
      isBeforeEmptyLine: isEmptyLineAfter,
    }),
    ({
      start,
      isLineStart,
      isAfterEmptyLine,
      raw,
      end,
      isBeforeEmptyLine,
    }) => ({
      type: "Comment",
      text: raw.trimEnd(),
      isBlock: raw.startsWith("/*"),
      isLineStart,
      isAfterEmptyLine,
      isBeforeEmptyLine,
      start,
      end,
    }),
    tap((comment) => {
      cursor.comments.push(comment);
    })
  );

const hasLineBreak = and(isString, includes("\n"));

function* triviaSteps(cursor) {
  yield pipe(cursor, take(/\s+/y), hasLineBreak);
  while (isCommentStart(cursor)) {
    readInlineComment(cursor);
    yield pipe(cursor, take(/\s+/y), hasLineBreak);
  }
}

// Skips whitespace and records any comments encountered.
export const skipSpaces = pipe(triviaSteps, Array.from, includes(true));

export const hasNewlineNext = (cursor) =>
  pipe(cursor, save, (mark) =>
    pipe(
      cursor,
      or(skipSpaces, isLineBreakBefore),
      tap(pipe(() => cursor, restore(mark)))
    )
  );

export const isAtEnd = (cursor) =>
  pipe(cursor, save, (mark) =>
    pipe(
      cursor,
      tap(skipSpaces),
      ({ position, text }) => pipe(position, lte(size(text))),
      tap(pipe(() => cursor, restore(mark)))
    )
  );

// Like take, but skips trivia first and fails when nothing matches.
export const expect =
  ({ regex, name }) =>
  (cursor) =>
    pipe(
      cursor,
      tap(skipSpaces),
      take(regex),
      unless(
        isString,
        pipe(() => cursor, fail(`expected ${name}`))
      )
    );
