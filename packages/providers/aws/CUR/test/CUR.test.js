import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("CUR", async function () {
  it("ReportDefinition", () =>
    pipe([
      () => ({
        groupType: "CUR::ReportDefinition",
        livesNotFound: ({ config }) => [{ ReportName: "b123" }],
      }),
      awsResourceTest,
    ])());
});
