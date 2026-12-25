import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

const config = () => ({ includeGroups: ["MediaStore"] });

describe("MediaStore", function () {
  it(
    "Container",
    pipe(
      () => ({
        config,
        groupType: "MediaStore::Container",
        livesNotFound: ({ config }) => [{ ContainerName: "c123" }],
      }),
      awsResourceTest
    )
  );
});
