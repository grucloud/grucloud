import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("KinesisVideo", function () {
  it(
    "Stream",
    pipe(
      () => ({
        groupType: "KinesisVideo::Stream",
        livesNotFound: ({ config }) => [
          {
            // arn:aws:kinesisvideo:us-east-1:840541460064:stream/input-video-stream/1676469240353
            StreamARN: `arn:${config.partition}:kinesisvideo:${
              config.region
            }:${config.accountId()}:stream/input-video-stream/1676469240352`,
          },
        ],
      }),
      awsResourceTest
    )
  );
  it.skip(
    "SignalingChannel",
    pipe(
      () => ({
        groupType: "SignalingChannel::Stream",
        livesNotFound: ({ config }) => [{}],
      }),
      awsResourceTest
    )
  );
  //
});
