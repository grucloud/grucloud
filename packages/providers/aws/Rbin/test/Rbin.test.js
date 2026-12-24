import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("Rbin", function () {
  it(
    "Rule",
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
    )
  );
});
