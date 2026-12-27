import assert from "node:assert";
import { callProp, eq, get, not, pipe, size, tap } from "riocuru";
import { attachComments, linkParents } from "./comments.js";
import { printRoot } from "./layout.js";
import { parse } from "./parse.js";
import { printDoc } from "./printDoc.js";

const countComments = pipe(parse, get("comments"), size);

// Better no result than a result without one of the comments
const checkComments = (code) =>
  tap.if(
    not(eq(countComments, () => countComments(code))),
    pipe(
      () => new SyntaxError("JavaScript: a comment would be lost"),
      assert.fail
    )
  );

const normalizeLineBreaks = callProp("replace", /\r\n?/g, "\n");

const print = (options) =>
  pipe(
    normalizeLineBreaks,
    (text) => pipe(text, parse, attachComments(text), linkParents),
    printRoot(options),
    printDoc
  );

// formatWith(options)(code) => the code with the style of Prettier
export const formatWith =
  (options = {}) =>
  (code) =>
    pipe(code, print(options), checkComments(normalizeLineBreaks(code)));

// format(code) => the code with the style of Prettier
export const format = formatWith();

export { parse };
