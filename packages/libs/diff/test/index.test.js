import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { forEach, get, identity, pipe } from "riocuru";
import { diffArrays, diffHunks, diffJson } from "../index.js";

const sides = { from: get("from"), to: get("to") };

const deepEqualTo = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

const testCases = (diff) =>
  forEach(({ name, from, to, expected }) =>
    it(name, () => pipe({ from, to }, diff(sides), deepEqualTo(expected)))
  );

describe("diffArrays", () => {
  pipe(
    [
      {
        name: "equal items",
        from: [{ id: 1 }],
        to: [{ id: 1 }],
        expected: { removed: [], added: [] },
      },
      {
        name: "empty arrays",
        from: [],
        to: [],
        expected: { removed: [], added: [] },
      },
      {
        name: "removed, kept and added items",
        from: [{ id: 1 }, { id: 2 }],
        to: [{ id: 2 }, { id: 3 }],
        expected: { removed: [{ id: 1 }], added: [{ id: 3 }] },
      },
      {
        name: "several changes, in order",
        from: ["a", "b", "c", "d"],
        to: ["x", "b", "y", "d", "z"],
        expected: { removed: ["a", "c"], added: ["x", "y", "z"] },
      },
      {
        name: "a moved item",
        from: ["a", "b"],
        to: ["b", "a"],
        expected: { removed: ["b"], added: ["b"] },
      },
    ],
    testCases(diffArrays)
  );

  it("uses a side that is not a function as is", () =>
    pipe(
      ["b"],
      diffArrays({ from: ["a"], to: identity }),
      deepEqualTo({ removed: ["a"], added: ["b"] })
    ));
});

describe("diffJson", () => {
  pipe(
    [
      {
        name: "equal objects, whatever the order of their keys",
        from: { a: 1, b: { d: 1, c: [] } },
        to: { b: { c: [], d: 1 }, a: 1 },
        expected: [
          {
            value: '{\n  "a": 1,\n  "b": {\n    "c": [],\n    "d": 1\n  }\n}',
          },
        ],
      },
      {
        name: "an updated value",
        from: { a: 1 },
        to: { a: 2 },
        expected: [
          { value: "{\n" },
          { value: '  "a": 1\n', removed: true },
          { value: '  "a": 2\n', added: true },
          { value: "}" },
        ],
      },
      {
        name: "a key added at the end, without a change to the line before",
        from: { a: 1 },
        to: { a: 1, b: 2 },
        expected: [
          { value: '{\n  "a": 1,\n' },
          { value: '  "b": 2\n', added: true },
          { value: "}" },
        ],
      },
      {
        name: "a key removed at the end, without a change to the line before",
        from: { a: 1, b: 2 },
        to: { a: 1 },
        expected: [
          { value: '{\n  "a": 1,\n' },
          { value: '  "b": 2\n', removed: true },
          { value: "}" },
        ],
      },
      {
        name: "undefined values and functions as missing",
        from: { a: undefined, b: () => 1 },
        to: {},
        expected: [{ value: "{}" }],
      },
      {
        name: "strings as they are",
        from: "a",
        to: "b",
        expected: [
          { value: "a", removed: true },
          { value: "b", added: true },
        ],
      },
      { name: "empty strings", from: "", to: "", expected: [] },
    ],
    testCases(diffJson)
  );
});

describe("diffHunks", () => {
  pipe(
    [
      { name: "equal texts", from: "a\nb\n", to: "a\nb\n", expected: [] },
      {
        name: "a changed line",
        from: "a\nb\nc\n",
        to: "a\nx\nc\n",
        expected: [{ lines: [" a", "-b", "+x", " c"], newLines: 3 }],
      },
      {
        name: "four lines of context",
        from: "1\n2\n3\n4\n5\na\n1\n2\n3\n4\n5\n",
        to: "1\n2\n3\n4\n5\nb\n1\n2\n3\n4\n5\n",
        expected: [
          {
            lines: [" 2", " 3", " 4", " 5", "-a", "+b", " 1", " 2", " 3", " 4"],
            newLines: 9,
          },
        ],
      },
      {
        name: "changes eight lines apart in one hunk",
        from: "a\n1\n2\n3\n4\n5\n6\n7\n8\nb\n",
        to: "1\n2\n3\n4\n5\n6\n7\n8\n",
        expected: [
          {
            lines: ["-a", " 1", " 2", " 3", " 4", " 5", " 6", " 7", " 8", "-b"],
            newLines: 8,
          },
        ],
      },
      {
        name: "changes nine lines apart in two hunks",
        from: "a\n1\n2\n3\n4\n5\n6\n7\n8\n9\nb\n",
        to: "1\n2\n3\n4\n5\n6\n7\n8\n9\n",
        expected: [
          { lines: ["-a", " 1", " 2", " 3", " 4"], newLines: 4 },
          { lines: [" 6", " 7", " 8", " 9", "-b"], newLines: 4 },
        ],
      },
      {
        name: "a missing final line break",
        from: "a\nb",
        to: "a\nb\n",
        expected: [
          {
            lines: [" a", "-b", "\\ No newline at end of file", "+b"],
            newLines: 2,
          },
        ],
      },
    ],
    testCases(diffHunks)
  );
});
