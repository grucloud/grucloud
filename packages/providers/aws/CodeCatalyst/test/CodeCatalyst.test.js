import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("CodeCatalyst", function () {
  it.skip(
    "Project",
    pipe(
      () => ({
        groupType: "CodeCatalyst::Project",
        livesNotFound: ({ config }) => [{ spaceName: "r123" }],
      }),
      awsResourceTest
    )
  );
  it.skip(
    "Space",
    pipe(
      () => ({
        groupType: "CodeCatalyst::Space",
        livesNotFound: ({ config }) => [{ name: "r123" }],
      }),
      awsResourceTest
    )
  );
});
