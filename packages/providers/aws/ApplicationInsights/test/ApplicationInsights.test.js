import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("ApplicationInsights", async function () {
  it("Application", () =>
    pipe([
      () => ({
        groupType: "ApplicationInsights::Application",
        livesNotFound: ({ config }) => [{ ResourceGroupName: "123" }],
      }),
      awsResourceTest,
    ])());
});
