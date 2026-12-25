import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("Batch", function () {
  it(
    "ComputeEnvironment",
    pipe(
      () => ({
        groupType: "Batch::ComputeEnvironment",
        livesNotFound: ({ config }) => [
          {
            computeEnvironmentName: "compute-environment",
          },
        ],
      }),
      awsResourceTest
    )
  );
  it(
    "JobDefinition",
    pipe(
      () => ({
        groupType: "Batch::JobDefinition",
        livesNotFound: ({ config }) => [
          {
            jobDefinitionArn: `arn:${
              config.partition
            }:batch:us-east-1:${config.accountId()}:job-definition/job-definition:1`,
          },
        ],
        skipDelete: true,
        skipGetById: true,
      }),
      awsResourceTest
    )
  );
  it(
    "JobQueue",
    pipe(
      () => ({
        groupType: "Batch::JobQueue",
        livesNotFound: ({ config }) => [
          {
            jobQueueName: "j123",
          },
        ],
      }),
      awsResourceTest
    )
  );
  it(
    "SchedulingPolicy",
    pipe(
      () => ({
        groupType: "Batch::SchedulingPolicy",
        livesNotFound: ({ config }) => [
          {
            arn: `arn:${
              config.partition
            }:batch:us-east-1:${config.accountId()}:scheduling-policy/a123`,
          },
        ],
      }),
      awsResourceTest
    )
  );
});
