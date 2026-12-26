import { callProp, pipe } from "riocuru";
import { attachComments } from "./comments.js";
import { printRoot } from "./layout.js";
import { parse } from "./parse.js";
import { printDoc } from "./printDoc.js";

const normalizeLineBreaks = callProp("replace", /\r\n?/g, "\n");

// formatWith(options)(code) => the code with the style of Prettier
export const formatWith = (options = {}) =>
  pipe(
    normalizeLineBreaks,
    (text) => pipe(text, parse, attachComments(text)),
    printRoot(options),
    printDoc,
  );

// format(code) => the code with the style of Prettier
export const format = formatWith();

export { parse };
