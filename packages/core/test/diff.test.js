import { describe, it } from "node:test";
import assert from "assert";
import { detailedDiff } from "deep-object-diff";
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

describe("detailedDiff", function () {
  it("detailedDiff undefined", function () {
    const resultTargetLive = detailedDiff(target, live);
    const resultLiveTarget = detailedDiff(live, target);
    assert(resultTargetLive);
    assert(resultLiveTarget);
  });
});
