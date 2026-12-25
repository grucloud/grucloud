import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("MWAA", function () {
  it(
    "Environment",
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
    )
  );
});
