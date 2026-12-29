import {
  all,
  append,
  assign,
  callProp,
  eq,
  get,
  gt,
  identity,
  isEmpty,
  lte,
  map,
  memoize,
  or,
  pipe,
  size,
  switchCase,
  tap,
  unless,
  when,
} from "riocuru";
import { expect, fail, isAt, match, take } from "./cursor.js";

// The texts: without quotes, with quotes, and in a block. They are { text, isPlain }.

// One new line is a space. With empty lines, only these are kept.
const toBreaks = pipe(
  callProp("replace", /[^\n]/g, ""),
  callProp("slice", 1),
  when(isEmpty, " ")
);

const foldLines = callProp("replace", /(?<![ \t])[ \t]*\n[ \t\n]*/g, toBreaks);

// A word stops before ": " and " #".
const WORD = String.raw`(?:[^ \t\n:#]|:(?=[^ \t\n])|(?<=[^ \t\n])#)+`;
const LINE = String.raw`${WORD}(?:[ \t]+${WORD})*`;
const START = String.raw`(?=[^ \t\n?:,\-[\]{}#&*!|>'"%@${"`"}]|[-?:][^ \t\n])`;
const DOCUMENT_MARKER = String.raw`(?:---|\.\.\.)[ \t\n]`;

const hasMarker = pipe(
  callProp("match", new RegExp(`\\n${DOCUMENT_MARKER}`)),
  Boolean
);

// The next lines of the text have more than \`indent\` spaces.
const plainOf = memoize()(
  (indent) =>
    new RegExp(
      `${START}${LINE}(?:[ \\t]*\\n(?:[ \\t]*\\n)*(?!${DOCUMENT_MARKER}) {${
        indent + 1
      }}[ \\t]*${LINE})*`,
      "y"
    )
);

const UNEXPECTED = "unexpected character";

const toPlain = all({ text: foldLines, isPlain: true });

export const readPlain = ({ cursor, indent }) =>
  pipe(
    cursor,
    expect({ regex: plainOf(indent), message: UNEXPECTED }),
    toPlain
  );

// A key is on one line.
const PLAIN_KEY = String.raw`${START}${LINE}[ \t]*:(?=[ \t\n])`;

export const isKey = isAt(
  new RegExp(
    String.raw`(?:"[^"\\\n]*(?:\\.[^"\\\n]*)*"|'[^'\n]*(?:''[^'\n]*)*'|\*[^ \t\n,[\]{}]+)[ \t]*:(?=[ \t\n])|${PLAIN_KEY}`,
    "y"
  )
);

const removeColon = callProp("replace", /(?<![ \t])[ \t]*:$/, "");

export const readPlainKey = pipe(
  expect({ regex: new RegExp(PLAIN_KEY, "y"), message: "a missing key" }),
  removeColon,
  all({ text: identity, isPlain: true })
);

const FLOW_WORD = String.raw`(?:[^ \t\n:#,[\]{}]|:(?![ \t\n,[\]{}])|(?<=[^ \t\n])#)+`;
const FLOW_START = String.raw`(?=[^ \t\n?:,\-[\]{}#&*!|>'"%@${"`"}]|[-?:][^ \t\n,[\]{}])`;
const FLOW_PLAIN = new RegExp(
  `${FLOW_START}${FLOW_WORD}(?:[ \\t\\n]+${FLOW_WORD})*`,
  "y"
);

export const readFlowPlain = pipe(
  expect({ regex: FLOW_PLAIN, message: UNEXPECTED }),
  toPlain
);

// The text between the quotes
const readBetween =
  ({ regex, message }) =>
  (cursor) =>
    pipe(
      cursor,
      expect({ regex, message }),
      callProp("slice", 1, -1),
      tap.if(hasMarker, () => fail("a document marker in quotes")(cursor))
    );

const toQuoted = (text) => ({ text, isPlain: false });

export const readSingleQuoted = pipe(
  readBetween({ regex: /'[^']*(?:''[^']*)*'/y, message: "a missing '" }),
  foldLines,
  callProp("replaceAll", "''", "'"),
  toQuoted
);

const ESCAPES = {
  0: "\0",
  a: "\x07",
  b: "\b",
  t: "\t",
  "\t": "\t",
  n: "\n",
  v: "\v",
  f: "\f",
  r: "\r",
  e: "\x1b",
  " ": " ",
  '"': '"',
  "/": "/",
  "\\": "\\",
  N: "\x85",
  _: "\xa0",
  L: "\u2028",
  P: "\u2029",
};

const fromHexadecimal = (digits) =>
  String.fromCodePoint(Number.parseInt(digits, 16));

const readEscape = (escape) =>
  pipe(ESCAPES, get([escape])) ?? fromHexadecimal(escape.slice(1));

// An escape, an escaped new line, a new line, or a wrong escape
const ESCAPES_AND_BREAKS =
  /\\(x[\da-fA-F]{2}|u[\da-fA-F]{4}|U[\da-fA-F]{8}|[0abtnvfreN_LP "/\\\t])|\\\n[ \t\n]*|(?<!(?<!\\)[ \t])[ \t]*\n[ \t\n]*|\\/g;

const replaceEscape =
  (cursor) =>
  (...[match, escape]) =>
    pipe(
      match,
      switchCase(
        () => escape,
        () => readEscape(escape),
        eq("\\"),
        () => pipe(cursor, fail("unknown escape")),
        callProp("startsWith", "\\"),
        "",
        toBreaks
      )
    );

const readEscapes = pipe(replaceEscape, (replacer) =>
  callProp("replace", ESCAPES_AND_BREAKS, replacer)
);

export const readDoubleQuoted = (cursor) =>
  pipe(
    cursor,
    readBetween({
      regex: /"[^"\\]*(?:\\[^][^"\\]*)*"/y,
      message: 'a missing "',
    }),
    readEscapes(cursor),
    toQuoted
  );

const HEADER =
  /[|>](?:[-+][1-9]?|[1-9][-+]?)?(?=[ \t\n])[ \t]*(?:(?<=[ \t\n])#[^\n]*)?\n/y;

const linesOf = memoize()(
  (indent) =>
    new RegExp(
      `(?:(?!${DOCUMENT_MARKER})(?: {${indent}}[^\\n]*| {0,${indent}})\\n)*`,
      "y"
    )
);

const FIRST_LINE = /((?: *\n)*)( *)([^]?)/y;

// The first line that is not empty gives the indentation. The empty ones before it can't be longer.
const detectWidth = ({ cursor, indent }) =>
  pipe(
    cursor,
    match(FIRST_LINE),
    ([, blanks, { length }, next]) => ({
      next,
      width: length,
      blankWidth: Math.max(...pipe(blanks, callProp("split", "\n"), map(size))),
    }),
    switchCase(
      or(lte(get("width"), indent), eq(get("next"), "")),
      ({ blankWidth }) => Math.max(blankWidth, indent + 1),
      gt(get("blankWidth"), get("width")),
      () => pipe(cursor, fail("an empty line with too many spaces")),
      get("width")
    )
  );

const toWidth = ({ cursor, indent, header }) =>
  pipe(
    header,
    callProp("match", /^.[-+]?([1-9])/),
    switchCase(
      Boolean,
      ([, digit]) => indent + Number(digit),
      () => pipe({ cursor, indent }, detectWidth)
    )
  );

const removeIndent = (width) =>
  callProp("replace", new RegExp(`^ {0,${width}}`, "gm"), "");

// The lines that start with a space are not folded.
const foldBlock = callProp(
  "replace",
  /(?<=(?:^|\n)[^ \t\n][^\n]*)\n(\n*)(?=[^ \t\n])/g,
  (...[, breaks]) => pipe(breaks, when(isEmpty, " "))
);

const removeLastBreaks = callProp("replace", /(?<!\n)\n+$/, "");

// "-" removes the last new lines, "+" keeps them, and otherwise there is one.
const chomp = ({ header }) =>
  switchCase(
    () => /^.[1-9]?-/.test(header),
    removeLastBreaks,
    () => /^.[1-9]?\+/.test(header),
    identity,
    pipe(removeLastBreaks, unless(isEmpty, append("\n")))
  );

const readHeader = expect({ regex: HEADER, message: "a wrong block header" });

// | keeps the lines, and > folds them.
export const readBlockText = pipe(
  assign({ header: pipe(get("cursor"), readHeader) }),
  assign({ width: toWidth }),
  ({ cursor, header, width }) =>
    pipe(
      cursor,
      take(linesOf(width)),
      removeIndent(width),
      when(() => header.startsWith(">"), foldBlock),
      chomp({ header }),
      toQuoted
    )
);
