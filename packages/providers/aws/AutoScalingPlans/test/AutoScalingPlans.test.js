import assert from "node:assert";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("AutoScalingPlans", async function () {
  it("ScalingPlan", () =>
    pipe(
      () => ({
        groupType: "AutoScalingPlans::ScalingPlan",
        livesNotFound: ({ config }) => [
          { ScalingPlanName: "sp-123", ScalingPlanVersion: 1 },
        ],
      }),
      awsResourceTest
    )());
});
