import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("EMRContainers", function () {
  it(
    "VirtualCluster",
    pipe(
      () => ({
        groupType: "EMRContainers::VirtualCluster",
        livesNotFound: ({ config }) => [
          {
            id: "123application12345",
          },
        ],
      }),
      awsResourceTest
    )
  );
});
