import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("CodePipeline", function () {
  it(
    "CustomActionType",
    pipe(
      () => ({
        groupType: "CodePipeline::CustomActionType",
        livesNotFound: ({ config }) => [
          { category: "Source", provider: "p123", version: "1" },
        ],
      }),
      awsResourceTest
    )
  );
  it(
    "Pipeline",
    pipe(
      () => ({
        groupType: "CodePipeline::Pipeline",
        livesNotFound: ({ config }) => [{ pipeline: { name: "123" } }],
      }),
      awsResourceTest
    )
  );
  it(
    "Webhook",
    pipe(
      () => ({
        groupType: "CodePipeline::Webhook",
        livesNotFound: ({ config }) => [{ webhook: { name: "123" } }],
      }),
      awsResourceTest
    )
  );
});
