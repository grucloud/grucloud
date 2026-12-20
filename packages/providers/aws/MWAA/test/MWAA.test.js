import assert from "node:assert";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("MWAA", async function () {
  it("Environment", () =>
    pipe(
      () => ({
        groupType: "MWAA::Environment",
        livesNotFound: ({ config }) => [
          {
            Name: "env",
          },
        ],
      }),
      awsResourceTest
    )());
});
