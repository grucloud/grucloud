import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("AutoScalingPlans", function () {
  it(
    "ScalingPlan",
    pipe(
      () => ({
        groupType: "AutoScalingPlans::ScalingPlan",
        livesNotFound: ({ config }) => [
          { ScalingPlanName: "sp-123", ScalingPlanVersion: 1 },
        ],
      }),
      awsResourceTest
    )
  );
});
