import assert from "assert";
import { callProp, get, isFunction, pipe, tap } from "riocuru";
// https://github.com/sindresorhus/multiline/blob/main/index.js

const reCommentContents =
  /\/\*!?(?:@preserve)?[ \t]*(?:\r\n|\n)([\s\S]*?)(?:\r\n|\n)[ \t]*\*\//;

const execRegex = (re) => (str) => re.exec(str);

export const multiline = pipe(
  tap((fn) => {
    assert(isFunction(fn), new TypeError("Expected a function"));
  }),
  callProp("toString"),
  execRegex(reCommentContents),
  tap((match) => {
    assert(match, new TypeError("Multiline comment missing."));
  }),
  get(1)
);
