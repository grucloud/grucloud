import {
  all,
  and,
  append,
  assign,
  callProp,
  find,
  first,
  get,
  isIn,
  isString,
  last,
  lt,
  gte,
  map,
  not,
  objOf,
  or,
  pipe,
  reduce,
  reduceRight,
  size,
  switchCase,
  tap,
} from "riocuru";
import { line } from "./doc.js";
import { lazy } from "./lazy.js";
import { textWidth } from "./literal.js";

// Turns a document into text, with lines of 80 characters when possible.
// The algorithm is the one of Prettier, which comes from "A prettier printer" by Philip Wadler.

const WIDTH = 80;
const INDENT = 2;

// The stack is what remains to print, the first document on top: { doc, isFlat, indent, next }
// The lines of a flat document do not break.

const typeOf = switchCase(isString, "text", Array.isArray, "list", get("type"));

const contentsOf = get("doc.contents");

const pushAll = (stack) =>
  pipe(
    stack,
    get("doc"),
    reduceRight((next, doc) => ({ ...stack, doc, next }), stack.next)
  );

// The documents that are printed the same way everywhere
const EXPAND = {
  list: pushAll,
  indent: assign({
    doc: contentsOf,
    indent: ({ indent }) => indent + INDENT,
  }),
  indentAt: assign({ doc: contentsOf, indent: get("doc.column") }),
  indentWith: assign({
    doc: contentsOf,
    indent: switchCase(
      ({ doc, brokenGroups }) => brokenGroups.has(doc.reference),
      ({ indent }) => indent + INDENT,
      get("indent")
    ),
  }),
  either: assign({
    doc: switchCase(get("isFlat"), get("doc.flat"), get("doc.broken")),
  }),
  breakParent: get("next"),
};

// What comes on the current line
const EXPAND_LINE = {
  ...EXPAND,
  text: get("next"),
  lineSuffix: get("next"),
  line: assign({ doc: get("doc.flat") }),
  group: assign({
    doc: contentsOf,
    isFlat: and(get("isFlat"), not(get("doc.isBroken"))),
  }),
  firstFit: assign({
    doc: switchCase(
      get("isFlat"),
      pipe(get("doc.choices"), first),
      pipe(get("doc.choices"), last)
    ),
  }),
  afterSpace: assign({ doc: pipe(contentsOf, (doc) => [" ", doc]) }),
  fill: assign({ doc: pipe(get("doc.words"), callProp("join", ", ")) }),
};

const expandLine = (stack) => EXPAND_LINE[typeOf(stack.doc)](stack);

const isLineEnd = or(
  get("doc.isHard"),
  and(not(get("isFlat")), pipe(get("doc.type"), isIn(["line", "afterSpace"])))
);

const widthOf = switchCase(isString, textWidth, 0);

// Is there enough width for what comes on the current line ?
const fits = switchCase(
  lt(get("width"), 0),
  false,
  or(not(get("stack")), pipe(get("stack"), isLineEnd)),
  true,
  pipe(
    all({
      stack: pipe(get("stack"), expandLine),
      width: ({ stack, width }) => width - widthOf(stack.doc),
    }),
    lazy(() => fits)
  )
);

// The state is { stack, column, margin, mustMeasure, suffixes, text }
// - suffixes: what to print at the end of the line, the last one first
// - margin: the spaces to print before the next text, so that the empty lines have none
// - mustMeasure: a line has been broken in a flat document, so what follows has to be measured
// - text: the text of this step
// A step returns what changes in the state.

const staysFlat = and(get("stack.isFlat"), not(get("mustMeasure")));

const fitsIn = ({ stack, column }) =>
  pipe(
    (doc) => ({
      stack: { ...stack, doc, isFlat: true },
      width: WIDTH - column,
    }),
    fits
  );

const canBeFlat = (state) => or(() => staysFlat(state), fitsIn(state));

const printText = switchCase(
  get("stack.doc"),
  ({ stack, column, margin }) => ({
    stack: stack.next,
    text: `${" ".repeat(margin)}${stack.doc}`,
    column: column + textWidth(stack.doc),
    margin: 0,
  }),
  all({ stack: get("stack.next") })
);

const nextIndent = switchCase(
  get("stack.doc.isLiteral"),
  0,
  get("stack.indent")
);

const breakLine = all({
  text: "\n",
  stack: get("stack.next"),
  column: nextIndent,
  margin: nextIndent,
  mustMeasure: or(get("mustMeasure"), get("stack.isFlat")),
});

const pushSuffix = ({ stack, suffixes }) => ({
  stack: stack.next,
  suffixes: { doc: contentsOf(stack), indent: stack.indent, next: suffixes },
});

// Puts the suffixes before what remains to print
const flushSuffixes = ({ stack, suffixes: { doc, indent, next } }) => ({
  stack: { ...stack, doc, indent, isFlat: false, next: stack },
  suffixes: next,
});

const printLine = switchCase(
  not(pipe(get("stack"), isLineEnd)),
  all({ stack: pipe(get("stack"), EXPAND_LINE.line) }),
  get("suffixes"),
  flushSuffixes,
  breakLine
);

const isGroupFlat = (state) =>
  pipe(
    state,
    get("stack.doc"),
    and(not(get("isBroken")), pipe(get("contents"), canBeFlat(state)))
  );

const printGroup = pipe(
  all({ stack: get("stack"), isFlat: isGroupFlat }),
  tap(
    switchCase(
      get("isFlat"),
      ({ stack }) => stack.brokenGroups.delete(stack.doc),
      ({ stack }) => stack.brokenGroups.add(stack.doc)
    )
  ),
  ({ stack, isFlat }) => ({
    stack: { ...stack, doc: stack.doc.contents, isFlat },
    mustMeasure: false,
  })
);

const printFirstFit = (state) =>
  pipe(
    state,
    get("stack.doc.choices"),
    all({ choice: find(canBeFlat(state)), broken: last }),
    ({ choice, broken }) => ({
      stack: {
        ...state.stack,
        doc: choice ?? broken,
        isFlat: Boolean(choice),
      },
      mustMeasure: false,
    })
  );

const startsOnSameLine = pipe(
  assign({
    stack: pipe(get("stack"), (stack) => ({
      next: { ...stack, doc: contentsOf(stack) },
    })),
  }),
  (state) => fitsIn(state)(" ")
);

const printAfterSpace = pipe(
  all({ stack: get("stack"), isSameLine: or(staysFlat, startsOnSameLine) }),
  switchCase(
    get("isSameLine"),
    pipe(get("stack"), EXPAND_LINE.afterSpace),
    pipe(
      get("stack"),
      assign({
        doc: pipe(contentsOf, (doc) => [line, doc]),
        indent: ({ indent }) => indent + INDENT,
      })
    )
  ),
  objOf("stack")
);

const addWord = ({ line: { text, column }, word, indent }) =>
  pipe(
    word,
    size,
    (width) => column + 1 + width,
    switchCase(
      gte(WIDTH),
      (end) => ({ text: `${text} ${word}`, column: end }),
      () => ({
        text: `${text}\n${" ".repeat(indent)}${word}`,
        column: indent + size(word),
      })
    )
  );

const printWords = ({ stack, stack: { indent }, margin }) =>
  pipe(
    stack,
    get("doc.words"),
    map(append(",")),
    ([word, ...words]) =>
      pipe(
        words,
        reduce((line, word) => addWord({ line, word, indent }), {
          text: `${" ".repeat(margin)}${word}`,
          column: margin + size(word),
        })
      ),
    assign({ stack: () => stack.next, margin: 0 })
  );

const PRINT = {
  ...pipe(
    EXPAND,
    map((expand) => pipe(get("stack"), expand, objOf("stack")))
  ),
  text: printText,
  lineSuffix: pushSuffix,
  line: printLine,
  group: printGroup,
  firstFit: printFirstFit,
  afterSpace: printAfterSpace,
  fill: switchCase(
    get("stack.isFlat"),
    pipe(get("stack"), EXPAND_LINE.fill, objOf("stack")),
    printWords
  ),
};

// brokenGroups: the groups printed on several lines
const rootOf = (doc) => ({
  doc,
  isFlat: false,
  indent: 0,
  brokenGroups: new WeakSet(),
});

const printNext = switchCase(
  get("stack"),
  (state) => ({
    ...state,
    text: "",
    ...PRINT[typeOf(state.stack.doc)](state),
  }),
  undefined
);

// A loop, because recursion would overflow the stack on long files
function* printSteps(state) {
  while (state) {
    yield state.text;
    state = printNext(state);
  }
}

const startOf = all({
  stack: rootOf,
  column: 0,
  margin: 0,
  mustMeasure: false,
  text: "",
});

export const printDoc = pipe(
  startOf,
  printSteps,
  Array.from,
  callProp("join", "")
);
