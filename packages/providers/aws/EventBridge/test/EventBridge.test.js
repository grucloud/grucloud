import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("EventBridge", function () {
  it(
    "Endpoint",
    pipe(
      () => ({
        groupType: "EventBridge::Endpoint",
        livesNotFound: ({ config }) => [{ Name: "e123" }],
      }),
      awsResourceTest
    )
  );
});
