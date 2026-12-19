import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

const config = () => ({ includeGroups: ["LookoutVision"] });

describe("LookoutVision", async function () {
  it.skip("Project", () =>
    pipe([
      () => ({
        config,
        groupType: "LookoutVision::Project",
        livesNotFound: ({ config }) => [{}],
      }),
      awsResourceTest,
    ])());
});
