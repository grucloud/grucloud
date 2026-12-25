import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("DataBrew", function () {
  it.skip(
    "DataSet",
    pipe(
      () => ({
        groupType: "DataBrew::DataSet",
        livesNotFound: ({ config }) => [{ ReportName: "b123" }],
      }),
      awsResourceTest
    )
  );
  it.skip(
    "Job",
    pipe(
      () => ({
        groupType: "DataBrew::Job",
        livesNotFound: ({ config }) => [{ ReportName: "b123" }],
      }),
      awsResourceTest
    )
  );
  it.skip(
    "Project",
    pipe(
      () => ({
        groupType: "DataBrew::Project",
        livesNotFound: ({ config }) => [{ ReportName: "b123" }],
      }),
      awsResourceTest
    )
  );
  it.skip(
    "Recipe",
    pipe(
      () => ({
        groupType: "DataBrew::Recipe",
        livesNotFound: ({ config }) => [{ ReportName: "b123" }],
      }),
      awsResourceTest
    )
  );
  it.skip(
    "RuleSet",
    pipe(
      () => ({
        groupType: "DataBrew::RuleSet",
        livesNotFound: ({ config }) => [{ ReportName: "b123" }],
      }),
      awsResourceTest
    )
  );
  it.skip(
    "Schedule",
    pipe(
      () => ({
        groupType: "DataBrew::Schedule",
        livesNotFound: ({ config }) => [{ ReportName: "b123" }],
      }),
      awsResourceTest
    )
  );
});
