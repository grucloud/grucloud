import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("RedshiftData", async function () {
  it.skip("Statement", () =>
    pipe([
      () => ({
        groupType: "RedshiftData::Statement",
        livesNotFound: ({ config }) => [{ ClusterIdentifier: "c123" }],
      }),
      awsResourceTest,
    ])());
});
