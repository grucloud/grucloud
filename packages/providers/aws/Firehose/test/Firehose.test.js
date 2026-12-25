import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("Firehose", function () {
  it(
    "DeliveryStream",
    pipe(
      () => ({
        groupType: "Firehose::DeliveryStream",
        livesNotFound: ({ config }) => [
          {
            DeliveryStreamName: "a-12345",
          },
        ],
      }),
      awsResourceTest
    )
  );
});
