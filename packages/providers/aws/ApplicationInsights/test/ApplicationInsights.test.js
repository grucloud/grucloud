import assert from "node:assert";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("ApplicationInsights", async function () {
  it("Application", () =>
    pipe(
      () => ({
        groupType: "ApplicationInsights::Application",
        livesNotFound: ({ config }) => [{ ResourceGroupName: "123" }],
      }),
      awsResourceTest
    )());
});
