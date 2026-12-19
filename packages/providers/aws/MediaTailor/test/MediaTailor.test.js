import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

const config = () => ({ includeGroups: ["MediaTailor"] });

describe("MediaTailor", async function () {
  it("PlaybackConfiguration", () =>
    pipe([
      () => ({
        config,
        groupType: "MediaTailor::PlaybackConfiguration",
        livesNotFound: ({ config }) => [{ Name: "n123" }],
      }),
      awsResourceTest,
    ])());
});
