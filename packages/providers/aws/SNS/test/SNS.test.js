import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("SNS", async function () {
  it("Topic", () =>
    pipe([
      () => ({
        groupType: "SNS::Topic",
        livesNotFound: ({ config }) => [
          {
            Attributes: {
              TopicArn: `arn:${config.partition}:sns:${
                config.region
              }:${config.accountId()}:idnonotexist`,
            },
          },
        ],
      }),
      awsResourceTest,
    ])());
  it("PlatformApplication", () =>
    pipe([
      () => ({
        groupType: "SNS::PlatformApplication",
        livesNotFound: ({ config }) => [
          {
            PlatformApplicationArn: `arn:${config.partition}:sns:${
              config.region
            }:${config.accountId()}:app/GCM/ddddd`,
          },
        ],
      }),
      awsResourceTest,
    ])());
});
