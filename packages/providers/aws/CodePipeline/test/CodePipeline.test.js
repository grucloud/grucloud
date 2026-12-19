import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("CodePipeline", async function () {
  it("CustomActionType", () =>
    pipe([
      () => ({
        groupType: "CodePipeline::CustomActionType",
        livesNotFound: ({ config }) => [
          { category: "Source", provider: "p123", version: "1" },
        ],
      }),
      awsResourceTest,
    ])());
  it("Pipeline", () =>
    pipe([
      () => ({
        groupType: "CodePipeline::Pipeline",
        livesNotFound: ({ config }) => [{ pipeline: { name: "123" } }],
      }),
      awsResourceTest,
    ])());
  it("Webhook", () =>
    pipe([
      () => ({
        groupType: "CodePipeline::Webhook",
        livesNotFound: ({ config }) => [{ webhook: { name: "123" } }],
      }),
      awsResourceTest,
    ])());
});
