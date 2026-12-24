import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { forEach, pipe } from "riocuru";
import { textWidth, truncate } from "../width.js";

const red = (text) => `\x1b[31m${text}\x1b[39m`;

const widths = [
  ["", 0],
  ["vpc", 3],
  ["é", 1],
  ["e\u0301", 1],
  ["日本", 4],
  ["🚀", 2],
  ["👨‍👩‍👧", 2],
  ["\u200b", 0],
  [red("vpc"), 3],
];

describe("textWidth", () => {
  pipe(
    widths,
    forEach(([text, width]) =>
      it(JSON.stringify(text), () => {
        assert.equal(textWidth(text), width);
      })
    )
  );
});

const truncations = [
  { name: "a text that fits", text: "abcd", expected: "abcd" },
  { name: "a long text", text: "abcde", expected: "abc…" },
  { name: "a wide character is not cut", text: "ab日本", expected: "ab…" },
  {
    name: "a color is turned off",
    text: `a${red("bcdef")}`,
    expected: `a${red("bc")}…`,
  },
];

describe("truncate", () => {
  pipe(
    truncations,
    forEach(({ name, text, expected }) =>
      it(name, () => {
        assert.equal(truncate(4)(text), expected);
      })
    )
  );
});
