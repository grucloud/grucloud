import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("CodeCatalyst", async function () {
  it.skip("Project", () =>
    pipe([
      () => ({
        groupType: "CodeCatalyst::Project",
        livesNotFound: ({ config }) => [{ spaceName: "r123" }],
      }),
      awsResourceTest,
    ])());
  it.skip("Space", () =>
    pipe([
      () => ({
        groupType: "CodeCatalyst::Space",
        livesNotFound: ({ config }) => [{ name: "r123" }],
      }),
      awsResourceTest,
    ])());
});
