import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("SSMIncidents", async function () {
  it("ReplicationSet", () =>
    pipe([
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
      awsResourceTest,
    ])());
  it("ResponsePlan", () =>
    pipe([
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
      awsResourceTest,
    ])());
});
