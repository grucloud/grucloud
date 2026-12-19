import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("KinesisAnalyticsV2", async function () {
  it("Stream", () =>
    pipe([
      () => ({
        groupType: "KinesisAnalyticsV2::Application",
        livesNotFound: ({ config }) => [
          {
            ApplicationName: "a-12345",
            CreateTimestamp: new Date(),
          },
        ],
      }),
      awsResourceTest,
    ])());
  it.skip("StreamConsumer", () =>
    pipe([
      () => ({
        groupType: "KinesisAnalyticsV2::ApplicationSnapshot",
        livesNotFound: ({ config }) => [{}],
      }),
      awsResourceTest,
    ])());
});
