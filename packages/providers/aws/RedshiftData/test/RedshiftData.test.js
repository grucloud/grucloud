import assert from "node:assert";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("RedshiftData", async function () {
  it.skip("Statement", () =>
    pipe(
      () => ({
        groupType: "RedshiftData::Statement",
        livesNotFound: ({ config }) => [{ ClusterIdentifier: "c123" }],
      }),
      awsResourceTest
    )());
});
