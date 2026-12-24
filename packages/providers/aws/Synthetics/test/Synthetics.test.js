import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("Synthetics", function () {
  it(
    "Canary",
    pipe(
      () => ({
        groupType: "Synthetics::Canary",
        livesNotFound: ({ config }) => [
          {
            Name: "c123",
          },
        ],
      }),
      awsResourceTest
    )
  );
  it(
    "Group",
    pipe(
      () => ({
        groupType: "Synthetics::Group",
        livesNotFound: ({ config }) => [
          {
            Id: "22",
          },
        ],
      }),
      awsResourceTest
    )
  );
});
