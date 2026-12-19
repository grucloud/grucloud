import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("DocDBElastic", async function () {
  it("Cluster", () =>
    pipe([
      () => ({
        groupType: "DocDBElastic::Cluster",
        livesNotFound: ({ config }) => [
          {
            clusterArn: `arn:${config.partition}:docdb-elastic:${
              config.region
            }:${config.accountId()}:cluster/c123`,
          },
        ],
      }),
      awsResourceTest,
    ])());
});
