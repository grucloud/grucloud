import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("SQS", async function () {
  it("Queue", () =>
    pipe([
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
      awsResourceTest,
    ])());
  it("QueueRedriveAllowPolicy", () =>
    pipe([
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
      awsResourceTest,
    ])());
  it("QueueRedrivePolicy", () =>
    pipe([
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
      awsResourceTest,
    ])());
});
