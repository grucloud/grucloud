import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("OSIS", async function () {
  it("Pipeline", () =>
    pipe([
      () => ({
        groupType: "OSIS::Pipeline",
        livesNotFound: ({ config }) => [{ PipelineName: "p123" }],
      }),
      awsResourceTest,
    ])());
});
