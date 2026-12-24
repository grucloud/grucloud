import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { callProp, forEach, pipe } from "riocuru";
import { drawTable } from "../cliTable.js";

const equalTo = (expected) => (actual) => assert.equal(actual, expected);

const deepEqualTo = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

const testCases = forEach(({ name, rows, expected, ...options }) =>
  it(name, () =>
    pipe(
      rows,
      drawTable(options),
      callProp("split", "\n"),
      deepEqualTo(expected)
    )
  )
);

describe("drawTable", () => {
  testCases([
    {
      name: "one cell",
      colWidths: [5],
      rows: [["abc"]],
      expected: ["┌─────┐", "│ abc │", "└─────┘"],
    },
    {
      name: "cells of different heights",
      colWidths: [3, 4],
      rows: [
        ["a\nb", "c"],
        [{ content: "d" }, { content: "e\n\nf" }],
      ],
      expected: [
        "┌───┬────┐",
        "│ a │ c  │",
        "│ b │    │",
        "├───┼────┤",
        "│ d │ e  │",
        "│   │    │",
        "│   │ f  │",
        "└───┴────┘",
      ],
    },
    {
      name: "the borders follow the cells that span columns",
      colWidths: [3, 3, 3],
      rows: [
        [{ colSpan: 3, content: "abcdefghi" }],
        ["a", { colSpan: 2, content: "bcdef" }],
        [{ colSpan: 2, content: "abcde" }, "f"],
        ["a", "b", "c"],
        [{ colSpan: 3, content: "abcdefghij" }],
      ],
      expected: [
        "┌───────────┐",
        "│ abcdefghi │",
        "├───┬───────┤",
        "│ a │ bcdef │",
        "├───┴───┬───┤",
        "│ abcde │ f │",
        "├───┬───┼───┤",
        "│ a │ b │ c │",
        "├───┴───┴───┤",
        "│ abcdefgh… │",
        "└───────────┘",
      ],
    },
    {
      name: "values that are not strings",
      colWidths: [6, 3, 3],
      rows: [[false, 0, undefined]],
      expected: ["┌──────┬───┬───┐", "│ fal… │ 0 │   │", "└──────┴───┴───┘"],
    },
    {
      name: "columns too narrow for their content",
      colWidths: [3, 2],
      rows: [["abc", "d"]],
      expected: ["┌───┬──┐", "│ … │ … │", "└───┴──┘"],
    },
    {
      name: "a negative width is one column",
      colWidths: [-4, 0],
      rows: [["abc", ""]],
      expected: ["┌─┬─┐", "│ … │ … │", "└─┴─┘"],
    },
    {
      name: "without wordWrap, a long line is cut",
      colWidths: [9],
      rows: [["one two three"]],
      expected: ["┌─────────┐", "│ one tw… │", "└─────────┘"],
    },
    {
      name: "wordWrap breaks the lines between words",
      colWidths: [9],
      wordWrap: true,
      rows: [["one two  three\n\nfour five-six-seven  "]],
      expected: [
        "┌─────────┐",
        "│ one two │",
        "│ three   │",
        "│         │",
        "│ four    │",
        "│ five-s… │",
        "└─────────┘",
      ],
    },
    {
      name: "wordWrap uses the full width of a cell that spans columns",
      colWidths: [4, 4],
      wordWrap: true,
      rows: [[{ colSpan: 2, content: "abc def ghi" }]],
      expected: ["┌─────────┐", "│ abc def │", "│ ghi     │", "└─────────┘"],
    },
    {
      name: "wide and combined characters",
      colWidths: [8],
      rows: [["日本"], ["日本語日"], ["🚀 e\u0301"], ["👩‍👩‍👧 abc"]],
      expected: [
        "┌────────┐",
        "│ 日本   │",
        "├────────┤",
        "│ 日本…  │",
        "├────────┤",
        "│ 🚀 e\u0301   │",
        "├────────┤",
        "│ 👩‍👩‍👧 abc │",
        "└────────┘",
      ],
    },
    {
      name: "a color goes on with the next line, not on the borders",
      colWidths: [5],
      rows: [["\x1b[31mab\ncd\x1b[39m\ne"]],
      expected: [
        "┌─────┐",
        "│ \x1b[31mab\x1b[39m  │",
        "│ \x1b[31mcd\x1b[39m  │",
        "│ e   │",
        "└─────┘",
      ],
    },
    {
      name: "several styles, closed in the reverse order",
      colWidths: [4],
      rows: [["\x1b[92m\x1b[1ma\nb\x1b[22m\x1b[39m"]],
      expected: [
        "┌────┐",
        "│ \x1b[92m\x1b[1ma\x1b[22m\x1b[39m  │",
        "│ \x1b[92m\x1b[1mb\x1b[22m\x1b[39m  │",
        "└────┘",
      ],
    },
    {
      name: "a reset code closes every style",
      colWidths: [4],
      rows: [["\x1b[41m\x1b[4ma\x1b[0m\nb"]],
      expected: ["┌────┐", "│ \x1b[41m\x1b[4ma\x1b[0m  │", "│ b  │", "└────┘"],
    },
    {
      name: "a cut text closes its color before the ellipsis",
      colWidths: [5],
      rows: [["\x1b[31mabcdef\x1b[39m"]],
      expected: ["┌─────┐", "│ \x1b[31mab\x1b[39m… │", "└─────┘"],
    },
  ]);

  it("no rows", () => pipe([], drawTable({ colWidths: [5] }), equalTo("")));
});
