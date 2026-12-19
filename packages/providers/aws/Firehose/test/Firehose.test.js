import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("Firehose", async function () {
  it("DeliveryStream", () =>
    pipe([
      () => ({
        groupType: "Firehose::DeliveryStream",
        livesNotFound: ({ config }) => [
          {
            DeliveryStreamName: "a-12345",
          },
        ],
      }),
      awsResourceTest,
    ])());
});
