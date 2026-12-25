import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("RedshiftData", function () {
  it.skip(
    "Statement",
    pipe(
      () => ({
        groupType: "RedshiftData::Statement",
        livesNotFound: ({ config }) => [{ ClusterIdentifier: "c123" }],
      }),
      awsResourceTest
    )
  );
});
