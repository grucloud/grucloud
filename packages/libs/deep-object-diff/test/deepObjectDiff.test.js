import assert from "node:assert/strict";
import { it } from "node:test";
import { forEach, get, identity, pipe } from "riocuru";
import { deepDiff } from "../deepObjectDiff.js";

const deepEqualTo = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

const january1 = new Date("2026-01-01T00:00:00Z");
const sameTime = new Date("2026-01-01T00:00:00Z");
const january2 = new Date("2026-01-02T00:00:00Z");

const cases = [
  { name: "equal objects", from: { a: { b: 1 } }, to: { a: { b: 1 } } },
  { name: "an added key", from: {}, to: { a: 1 }, added: { a: 1 } },
  {
    name: "a deleted key",
    from: { a: 1 },
    to: {},
    deleted: { a: undefined },
  },
  { name: "an updated key", from: { a: 1 }, to: { a: 2 }, updated: { a: 2 } },
  {
    name: "nested keys",
    from: { a: { kept: 1, old: 2, changed: 3 } },
    to: { a: { kept: 1, new: 2, changed: 4 } },
    added: { a: { new: 2 } },
    deleted: { a: { old: undefined } },
    updated: { a: { changed: 4 } },
  },
  {
    name: "arrays by index",
    from: { a: ["x", "y"] },
    to: { a: ["z", "y", "w"] },
    added: { a: { 2: "w" } },
    updated: { a: { 0: "z" } },
  },
  {
    name: "an emptied array",
    from: { a: [1] },
    to: { a: [] },
    deleted: { a: { 0: undefined } },
    updated: { a: {} },
  },
  { name: "empty objects and arrays", from: { a: {} }, to: { a: [] } },
  {
    name: "an object that replaces a value",
    from: { a: 1 },
    to: { a: { b: 1 } },
    updated: { a: { b: 1 } },
  },
  {
    name: "a value that becomes null or undefined",
    from: { a: 1, b: 1 },
    to: { a: null, b: undefined },
    updated: { a: null, b: undefined },
  },
  {
    name: "a key added with the value undefined",
    from: {},
    to: { a: undefined },
    added: { a: undefined },
  },
  {
    name: "keys named size and length",
    from: { disk: { size: 1 }, list: {} },
    to: { disk: { size: 0 }, list: { length: 0 } },
    added: { list: { length: 0 } },
    updated: { disk: { size: 0 } },
  },
  {
    name: "dates by time",
    from: { same: january1, changed: january1 },
    to: { same: sameTime, changed: january2 },
    updated: { changed: january2 },
  },
  {
    name: "a date that replaces an object",
    from: { a: {} },
    to: { a: january1 },
    updated: { a: january1 },
  },
  {
    name: "a missing side",
    from: undefined,
    to: { a: 1 },
    updated: { a: 1 },
  },
];

pipe(
  cases,
  forEach(({ name, from, to, added = {}, deleted = {}, updated = {} }) =>
    it(`compares ${name}`, () =>
      pipe(
        { from, to },
        deepDiff({ from: get("from"), to: get("to") }),
        deepEqualTo({ added, deleted, updated })
      ))
  )
);

it("uses an operand that is not a function as is", () =>
  pipe(
    { a: 2 },
    deepDiff({ from: { a: 1 }, to: identity }),
    deepEqualTo({ added: {}, deleted: {}, updated: { a: 2 } })
  ));
