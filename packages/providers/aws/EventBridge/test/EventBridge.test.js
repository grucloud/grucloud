import assert from "node:assert";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("EventBridge", async function () {
  it("Endpoint", () =>
    pipe(
      () => ({
        groupType: "EventBridge::Endpoint",
        livesNotFound: ({ config }) => [{ Name: "e123" }],
      }),
      awsResourceTest
    )());
});
