import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

const config = () => ({ includeGroups: ["LookoutVision"] });

describe("LookoutVision", function () {
  it.skip(
    "Project",
    pipe(
      () => ({
        config,
        groupType: "LookoutVision::Project",
        livesNotFound: ({ config }) => [{}],
      }),
      awsResourceTest
    )
  );
});
