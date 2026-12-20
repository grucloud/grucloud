import assert from "node:assert";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("DocDBElastic", async function () {
  it("Cluster", () =>
    pipe(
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
      awsResourceTest
    )());
});
