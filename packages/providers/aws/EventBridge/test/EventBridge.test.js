import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("EventBridge", async function () {
  it("Endpoint", () =>
    pipe([
      () => ({
        groupType: "EventBridge::Endpoint",
        livesNotFound: ({ config }) => [{ Name: "e123" }],
      }),
      awsResourceTest,
    ])());
});
