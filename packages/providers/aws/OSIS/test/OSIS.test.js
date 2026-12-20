import assert from "node:assert";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("OSIS", function () {
  it("Pipeline", () =>
    pipe(
      () => ({
        groupType: "OSIS::Pipeline",
        livesNotFound: ({ config }) => [{ PipelineName: "p123" }],
      }),
      awsResourceTest
    )());
});
