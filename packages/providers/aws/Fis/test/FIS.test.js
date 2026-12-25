import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("Fis", function () {
  it(
    "ExperimentTemplate",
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
    )
  );
});
