import assert from "node:assert";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("StepFunctions", async function () {
  it("Activity", () =>
    pipe(
      () => ({
        groupType: "StepFunctions::Activity",
        livesNotFound: ({ config }) => [
          {
            activityArn: `arn:${config.partition}:states:${
              config.region
            }:${config.accountId()}:activity:test-test`,
          },
        ],
      }),
      awsResourceTest
    )());
  it("StateMachine", () =>
    pipe(
      () => ({
        groupType: "StepFunctions::StateMachine",
        livesNotFound: ({ config }) => [
          {
            stateMachineArn: `arn:${config.partition}:states:${
              config.region
            }:${config.accountId()}:stateMachine:test-test`,
          },
        ],
      }),
      awsResourceTest
    )());
});
