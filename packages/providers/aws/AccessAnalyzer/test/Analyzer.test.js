import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("AccessAnalyzer", function () {
  it(
    "Analyzer",
    pipe(
      () => ({
        groupType: "AccessAnalyzer::Analyzer",
        livesNotFound: ({ config }) => [{ analyzerName: "idonotexist" }],
      }),
      awsResourceTest
    )
  );
  it(
    "ArchiveRule",
    pipe(
      () => ({
        groupType: "AccessAnalyzer::ArchiveRule",
        livesNotFound: ({ config }) => [
          { analyzerName: "idonotexist", ruleName: "idonotexist" },
        ],
      }),
      awsResourceTest
    )
  );
});
