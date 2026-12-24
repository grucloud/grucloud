import { describe, it } from "node:test";
import assert from "assert";
import { get, pipe } from "riocuru";
import { deepDiff } from "@grucloud/deep-object-diff";
const live = {
  rules: [
    {
      destinations: [
        {
          region: "us-east-2",
        },
      ],
      repositoryFilters: undefined,
    },
  ],
};

const target = {
  rules: [
    {
      destinations: [
        {
          region: "us-east-2",
        },
      ],
    },
  ],
};

describe("deepDiff", function () {
  it("reports a key added with the value undefined", function () {
    pipe(
      { target, live },
      deepDiff({ from: get("target"), to: get("live") }),
      (targetDiff) =>
        assert.deepEqual(targetDiff, {
          added: { rules: { 0: { repositoryFilters: undefined } } },
          deleted: {},
          updated: {},
        })
    );
  });
});
