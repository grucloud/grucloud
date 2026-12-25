import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { forEach, pipe } from "riocuru";
import { lookup } from "../mimeTypes.js";

const files = [
  ["index.html", "text/html"],
  ["site/assets/app.min.js", "application/javascript"],
  ["LOGO.PNG", "image/png"],
  ["diagram.svg", "image/svg+xml"],
  ["gc-list.json", "application/json"],
  ["grucloud.log", "text/plain"],
  ["a.unknown", undefined],
  ["a.constructor", undefined],
  ["Makefile", undefined],
  ["folder.html/file", undefined],
  [".json", undefined],
  ["", undefined],
];

describe("lookup", () => {
  pipe(
    files,
    forEach(([file, type]) =>
      it(`${file} => ${type}`, () => {
        assert.equal(lookup(file), type);
      })
    )
  );
});
