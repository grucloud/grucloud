import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("CodeStarConnections", function () {
  it(
    "Connection",
    pipe(
      () => ({
        groupType: "CodeStarConnections::Connection",
        livesNotFound: ({ config }) => [
          {
            ConnectionArn: `arn:${config.partition}:codestar-connections:${
              config.region
            }:${config.accountId()}:connection/6ba9de29-73f2-436c-82e2-4ef7de54f061`,
          },
        ],
      }),
      awsResourceTest
    )
  );
  it.skip(
    "Host",
    pipe(
      () => ({
        groupType: "CodeStarConnections::Host",
        livesNotFound: ({ config }) => [
          {
            // ConnectionArn: `arn:${config.partition}:codestar-connections:${
            //   config.region
            // }:${config.accountId()}:connection/6ba9de29-73f2-436c-82e2-4ef7de54f061`,
          },
        ],
      }),
      awsResourceTest
    )
  );
});
