import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("ApplicationAutoScaling", function () {
  it(
    "Policy",
    pipe(
      () => ({
        groupType: "ApplicationAutoScaling::Policy",
        livesNotFound: ({ config }) => [
          {
            PolicyName: "p123",
            ResourceId: "r123",
            ScalableDimension: "dynamodb:index:ReadCapacityUnits",
            ServiceNamespace: "dynamodb",
          },
        ],
      }),
      awsResourceTest
    )
  );
  it(
    "Target",
    pipe(
      () => ({
        groupType: "ApplicationAutoScaling::Target",
        livesNotFound: ({ config }) => [
          {
            ResourceId: "r123",
            ScalableDimension: "dynamodb:index:ReadCapacityUnits",
            ServiceNamespace: "dynamodb",
          },
        ],
      }),
      awsResourceTest
    )
  );
});
