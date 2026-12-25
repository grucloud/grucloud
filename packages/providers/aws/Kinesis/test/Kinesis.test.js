import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("Kinesis", function () {
  it(
    "Stream",
    pipe(
      () => ({
        groupType: "Kinesis::Stream",
        livesNotFound: ({ config }) => [
          {
            StreamName: "a-12345",
          },
        ],
      }),
      awsResourceTest
    )
  );
  it(
    "StreamConsumer",
    pipe(
      () => ({
        groupType: "Kinesis::StreamConsumer",
        livesNotFound: ({ config }) => [
          {
            StreamARN: `arn:${config.partition}:kinesis:${
              config.region
            }:${config.accountId()}:stream/32no4tl70Fmr`,
            ConsumerARN: `arn:${config.partition}:kinesis:${
              config.region
            }:${config.accountId()}:stream/32no4tl70Fmr/consumer/123456789:1`,
          },
        ],
      }),
      awsResourceTest
    )
  );
});
