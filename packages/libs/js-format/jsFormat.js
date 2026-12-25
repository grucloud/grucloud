import { callProp, pipe } from "riocuru";
import { printNode } from "./layout.js";
import { parse } from "./parse.js";
import { printDoc } from "./printDoc.js";

const normalizeLineBreaks = callProp("replace", /\r\n?/g, "\n");

// format(code) => the code with the style of Prettier
export const format = pipe(normalizeLineBreaks, parse, printNode, printDoc);

export { parse };
