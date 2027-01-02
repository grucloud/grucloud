import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { forEach, pipe } from "riocuru";
import { parseTaskSize } from "../AwsTaskSize.js";

const SIZES = [
  { size: "512", expected: 0.5 },
  { size: 1024, expected: 1 },
  { size: "1 vCPU", expected: 1 },
  { size: ".5 vcpu", expected: 0.5 },
  { size: "2GB", expected: 2 },
  { size: "512 MB", expected: NaN },
  { size: "", expected: NaN },
  { size: undefined, expected: NaN },
];

const testSize = ({ size, expected }) =>
  it(`${size} is ${expected}`, () =>
    assert.equal(parseTaskSize(size), expected));

describe("parseTaskSize", () => pipe(SIZES, forEach(testSize)));
