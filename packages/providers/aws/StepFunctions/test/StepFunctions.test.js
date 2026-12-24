import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("StepFunctions", function () {
  it(
    "Activity",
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
    )
  );
  it(
    "StateMachine",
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
    )
  );
});
