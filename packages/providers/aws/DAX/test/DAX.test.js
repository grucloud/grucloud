import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("DAX", function () {
  it(
    "Cluster",
    pipe(
      () => ({
        groupType: "DAX::Cluster",
        livesNotFound: ({ config }) => [{ ClusterName: "c123" }],
      }),
      awsResourceTest
    )
  );
  it(
    "ParameterGroup",
    pipe(
      () => ({
        groupType: "DAX::ParameterGroup",
        livesNotFound: ({ config }) => [{ ParameterGroupName: "p123" }],
      }),
      awsResourceTest
    )
  );
  it(
    "SubnetGroup",
    pipe(
      () => ({
        groupType: "DAX::SubnetGroup",
        livesNotFound: ({ config }) => [{ SubnetGroupName: "s123" }],
      }),
      awsResourceTest
    )
  );
});
