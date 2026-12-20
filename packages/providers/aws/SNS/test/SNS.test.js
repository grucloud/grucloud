import assert from "node:assert";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("SNS", async function () {
  it("Topic", () =>
    pipe(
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
      awsResourceTest
    )());
  it("PlatformApplication", () =>
    pipe(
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
      awsResourceTest
    )());
});
