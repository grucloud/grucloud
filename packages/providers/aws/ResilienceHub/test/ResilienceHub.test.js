import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("ResilienceHub", function () {
  it(
    "App",
    pipe(
      () => ({
        groupType: "ResilienceHub::App",
        livesNotFound: ({ config }) => [
          {
            appArn: `arn:${config.partition}:resiliencehub:${
              config.region
            }:${config.accountId()}:app/b6e29843-fee3-4b39-84cc-33e51a87dd60`,
          },
        ],
      }),
      awsResourceTest
    )
  );
  it(
    "ResiliencyPolicy",
    pipe(
      () => ({
        groupType: "ResilienceHub::ResiliencyPolicy",
        livesNotFound: ({ config }) => [
          {
            policyArn: `arn:${config.partition}:resiliencehub:${
              config.region
            }:${config.accountId()}:resiliency-policy/b6e29843-fee3-4b39-84cc-33e51a87dd60`,
          },
        ],
      }),
      awsResourceTest
    )
  );
});
