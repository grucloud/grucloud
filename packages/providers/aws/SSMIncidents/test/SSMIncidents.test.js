import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("SSMIncidents", function () {
  it(
    "ReplicationSet",
    pipe(
      () => ({
        groupType: "SSMIncidents::ReplicationSet",
        livesNotFound: ({ config }) => [
          {
            arn: `arn:${config.partition}:ssm-incidents:${
              config.region
            }:${config.accountId()}/replication-set/q1234`,
          },
        ],
      }),
      awsResourceTest
    )
  );
  it(
    "ResponsePlan",
    pipe(
      () => ({
        groupType: "SSMIncidents::ResponsePlan",
        livesNotFound: ({ config }) => [
          {
            arn: `arn:${config.partition}:ssm-incidents:${
              config.region
            }:${config.accountId()}/response-plan/q1234`,
          },
        ],
      }),
      awsResourceTest
    )
  );
});
