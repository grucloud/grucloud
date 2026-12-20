import assert from "node:assert";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("Rbin", async function () {
  it("Rule", () =>
    pipe(
      () => ({
        groupType: "Rbin::Rule",
        livesNotFound: ({ config }) => [
          {
            Identifier: "12345678901",
          },
        ],
      }),
      awsResourceTest
    )());
});
