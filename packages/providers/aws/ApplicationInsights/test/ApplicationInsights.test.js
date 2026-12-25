import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("ApplicationInsights", function () {
  it(
    "Application",
    pipe(
      () => ({
        groupType: "ApplicationInsights::Application",
        livesNotFound: ({ config }) => [{ ResourceGroupName: "123" }],
      }),
      awsResourceTest
    )
  );
});
