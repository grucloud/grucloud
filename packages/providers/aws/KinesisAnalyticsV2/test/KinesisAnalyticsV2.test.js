import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("KinesisAnalyticsV2", function () {
  it(
    "Stream",
    pipe(
      () => ({
        groupType: "KinesisAnalyticsV2::Application",
        livesNotFound: ({ config }) => [
          {
            ApplicationName: "a-12345",
            CreateTimestamp: new Date(),
          },
        ],
      }),
      awsResourceTest
    )
  );
  it.skip(
    "StreamConsumer",
    pipe(
      () => ({
        groupType: "KinesisAnalyticsV2::ApplicationSnapshot",
        livesNotFound: ({ config }) => [{}],
      }),
      awsResourceTest
    )
  );
});
