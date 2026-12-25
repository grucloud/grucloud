import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

const config = () => ({ includeGroups: ["MediaTailor"] });

describe("MediaTailor", function () {
  it(
    "PlaybackConfiguration",
    pipe(
      () => ({
        config,
        groupType: "MediaTailor::PlaybackConfiguration",
        livesNotFound: ({ config }) => [{ Name: "n123" }],
      }),
      awsResourceTest
    )
  );
});
