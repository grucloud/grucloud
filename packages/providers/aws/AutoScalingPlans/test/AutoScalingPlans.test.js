import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("AutoScalingPlans", async function () {
  it("ScalingPlan", () =>
    pipe([
      () => ({
        groupType: "AutoScalingPlans::ScalingPlan",
        livesNotFound: ({ config }) => [
          { ScalingPlanName: "sp-123", ScalingPlanVersion: 1 },
        ],
      }),
      awsResourceTest,
    ])());
});
