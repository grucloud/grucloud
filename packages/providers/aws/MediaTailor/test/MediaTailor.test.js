import assert from "node:assert";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

const config = () => ({ includeGroups: ["MediaTailor"] });

describe("MediaTailor", async function () {
  it("PlaybackConfiguration", () =>
    pipe(
      () => ({
        config,
        groupType: "MediaTailor::PlaybackConfiguration",
        livesNotFound: ({ config }) => [{ Name: "n123" }],
      }),
      awsResourceTest
    )());
});
