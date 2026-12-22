import assert from "assert";
import { isFunction } from "riocuru";
// https://github.com/sindresorhus/multiline/blob/main/index.js

const reCommentContents =
  /\/\*!?(?:@preserve)?[ \t]*(?:\r\n|\n)([\s\S]*?)(?:\r\n|\n)[ \t]*\*\//;

export const multiline = (fn) => {
  assert(isFunction(fn), new TypeError("Expected a function"));

  const match = reCommentContents.exec(fn.toString());

  assert(match, new TypeError("Multiline comment missing."));

  return match[1];
};
