import assert from "node:assert";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("Fis", async function () {
  it("ExperimentTemplate", () =>
    pipe(
      () => ({
        groupType: "Fis::ExperimentTemplate",
        livesNotFound: ({ config }) => [
          {
            id: "i1234",
          },
        ],
      }),
      awsResourceTest
    )());
});
