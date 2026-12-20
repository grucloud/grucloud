import assert from "node:assert";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("CUR", async function () {
  it("ReportDefinition", () =>
    pipe(
      () => ({
        groupType: "CUR::ReportDefinition",
        livesNotFound: ({ config }) => [{ ReportName: "b123" }],
      }),
      awsResourceTest
    )());
});
