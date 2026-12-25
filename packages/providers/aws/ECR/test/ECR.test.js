import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("ECR", function () {
  it(
    "Registry",
    pipe(
      () => ({
        groupType: "ECR::Registry",
        livesNotFound: ({ config }) => [{}],
        //TODO
        skipDelete: true,
        skipGetById: true,
        skipGetByName: true,
      }),
      awsResourceTest
    )
  );
  it(
    "Repository",
    pipe(
      () => ({
        groupType: "ECR::Repository",
        livesNotFound: ({ config }) => [{ repositoryName: "12345" }],
      }),
      awsResourceTest
    )
  );
});
