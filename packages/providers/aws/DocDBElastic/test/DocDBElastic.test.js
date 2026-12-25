import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("DocDBElastic", function () {
  it(
    "Cluster",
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
    )
  );
});
