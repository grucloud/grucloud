import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { pipe } from "riocuru";
import { toDurations } from "../durations.js";

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

const RESULTS = [
  { name: "fast", status: "passed", seconds: 2, profile: "a", log: "f.log" },
  { name: "not-run", status: "not run" },
  { name: "slow", status: "failed", seconds: 30, profile: "b", log: "s.log" },
  { name: "skipped", status: "skipped", seconds: 1, profile: "a" },
  { name: "also-fast", status: "passed", seconds: 2, profile: "b" },
];

describe("durations", () => {
  it("has the slowest example first, without the ones which did not run", () =>
    pipe(
      RESULTS,
      toDurations,
      assertEqual({
        examples: 3,
        totalSeconds: 34,
        medianSeconds: 2,
        durations: [
          { name: "slow", seconds: 30, status: "failed", profile: "b" },
          { name: "also-fast", seconds: 2, status: "passed", profile: "b" },
          { name: "fast", seconds: 2, status: "passed", profile: "a" },
        ],
      })
    ));

  it("is empty when nothing was run", () =>
    pipe(
      [],
      toDurations,
      assertEqual({
        examples: 0,
        totalSeconds: 0,
        medianSeconds: undefined,
        durations: [],
      })
    ));
});
