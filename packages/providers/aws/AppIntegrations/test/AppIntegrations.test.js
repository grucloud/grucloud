import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("AppIntegrations", async function () {
  it("DataIntegration", () =>
    pipe([
      () => ({
        groupType: "AppIntegrations::DataIntegration",
        livesNotFound: ({ config }) => [{ Id: "a123" }],
      }),
      awsResourceTest,
    ])());
  it("EventIntegration", () =>
    pipe([
      () => ({
        groupType: "AppIntegrations::EventIntegration",
        livesNotFound: ({ config }) => [{ Name: "a123" }],
      }),
      awsResourceTest,
    ])());
});
