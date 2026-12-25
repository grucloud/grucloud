import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("SQS", function () {
  it(
    "Queue",
    pipe(
      () => ({
        groupType: "SQS::Queue",
        livesNotFound: ({ config }) => [
          {
            QueueUrl: `https://sqs.${
              config.region
            }.amazonaws.com/${config.accountId()}/MyNewerQueue`,
          },
        ],
      }),
      awsResourceTest
    )
  );
  it(
    "QueueRedriveAllowPolicy",
    pipe(
      () => ({
        groupType: "SQS::QueueRedriveAllowPolicy",
        livesNotFound: ({ config }) => [
          {
            QueueUrl: `https://sqs.${
              config.region
            }.amazonaws.com/${config.accountId()}/MyNewerQueue`,
          },
        ],
      }),
      awsResourceTest
    )
  );
  it(
    "QueueRedrivePolicy",
    pipe(
      () => ({
        groupType: "SQS::QueueRedrivePolicy",
        livesNotFound: ({ config }) => [
          {
            QueueUrl: `https://sqs.${
              config.region
            }.amazonaws.com/${config.accountId()}/MyNewerQueue`,
          },
        ],
      }),
      awsResourceTest
    )
  );
});
