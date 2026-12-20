import assert from "node:assert";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("EMRContainers", async function () {
  it("VirtualCluster", () =>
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
    )());
});
