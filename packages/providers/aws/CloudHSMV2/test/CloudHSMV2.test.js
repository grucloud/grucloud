import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("CloudHSMV2", function () {
  it(
    "Cluster",
    pipe(
      () => ({
        groupType: "CloudHSMV2::Cluster",
        livesNotFound: ({ config }) => [{ ClusterId: "cluster-igklspoyj5v" }],
      }),
      awsResourceTest
    )
  );
  it(
    "Hsm",
    pipe(
      () => ({
        groupType: "CloudHSMV2::Hsm",
        livesNotFound: ({ config }) => [
          { ClusterId: "cluster-igklspoyj5a", HsmId: "hsm-jf7qzgpf5d2" },
        ],
        skipGetByName: true,
      }),
      awsResourceTest
    )
  );
});
