import {
  all,
  callProp,
  eq,
  first,
  flatMap,
  get,
  identity,
  isIn,
  isString,
  map,
  or,
  pipe,
  some,
  switchCase,
} from "riocuru";
import { lazy } from "./lazy.js";

// A document describes a text and the places where its lines may break. It is one of:
// - a string
// - an array of documents
// - an object with a type, made by the functions below
// isBroken tells that the document does not fit on one line, whatever its length.

export const isBroken = switchCase(
  isString,
  false,
  Array.isArray,
  some(lazy(() => isBroken)),
  get("isBroken", false)
);

// A space, or a line break when the group around it is broken
export const line = { type: "line", flat: " " };

// Nothing, or a line break
export const softline = { type: "line", flat: "" };

export const hardline = { type: "line", isHard: true, isBroken: true };

// A line break without indentation, for the texts with several lines
const literalLine = { ...hardline, isLiteral: true };

// One text when the group around it is broken, another one when it is flat
const either = ({ broken = "", flat = "" }) => ({
  type: "either",
  broken,
  flat,
});

export const whenBroken = (broken) => either({ broken });

export const whenFlat = (flat) => either({ flat });

// A comma that is only there when the group around it is broken
export const trailingComma = whenBroken(",");

// Breaks the groups around it
export const breakParent = { type: "breakParent", isBroken: true };

// What goes at the end of the line, after all the rest: the comments
export const lineSuffix = (contents) => ({ type: "lineSuffix", contents });

const documentOf = (type) => all({ type, contents: identity, isBroken });

export const indent = documentOf("indent");

// Either all the lines of a group break, or none of them.
export const group = documentOf("group");

export const brokenGroup = all({
  type: "group",
  contents: identity,
  isBroken: true,
});

// The contents, with an indentation when another group, printed before, is broken
export const indentWith = (reference) =>
  all({
    type: "indentWith",
    reference: () => reference,
    contents: identity,
    isBroken,
  });

// The contents after a space, or on the next line when their start does not fit
export const afterSpace = documentOf("afterSpace");

// The next lines of the contents start at the column.
export const indentAt = all({
  type: "indentAt",
  column: get("column"),
  contents: get("contents"),
  isBroken: pipe(get("contents"), isBroken),
});

// The first of the documents that fits, or the last one with its lines broken
export const firstFit = all({
  type: "firstFit",
  choices: identity,
  isBroken: pipe(first, isBroken),
});

// As many words as possible on each line, with commas
export const fill = (words) => ({ type: "fill", words });

export const joinLines = pipe(
  flatMap((text) => [literalLine, text]),
  callProp("slice", 1)
);

export const hasLine = switchCase(
  isString,
  false,
  Array.isArray,
  some(lazy(() => hasLine)),
  or(eq(get("type"), "line"), ({ contents, choices = [] }) =>
    hasLine(contents ?? choices)
  )
);

// The document on one line
export const toFlatText = switchCase(
  isString,
  identity,
  Array.isArray,
  pipe(map(lazy(() => toFlatText)), callProp("join", "")),
  eq(get("type"), "line"),
  get("flat"),
  eq(get("type"), "either"),
  get("flat"),
  pipe(get("type"), isIn(["breakParent", "lineSuffix"])),
  "",
  eq(get("type"), "afterSpace"),
  ({ contents }) => ` ${toFlatText(contents)}`,
  pipe(
    get("contents"),
    lazy(() => toFlatText)
  )
);
