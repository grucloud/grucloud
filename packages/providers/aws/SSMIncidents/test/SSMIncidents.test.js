import assert from "node:assert";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("SSMIncidents", async function () {
  it("ReplicationSet", () =>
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
    )());
  it("ResponsePlan", () =>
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
    )());
});
