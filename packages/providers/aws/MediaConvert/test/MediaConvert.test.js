import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

const config = () => ({ includeGroups: ["MediaConvert"] });

describe("MediaConvert", async function () {
  it("JobTemplate", () =>
    pipe([
      () => ({
        config,
        groupType: "MediaConvert::JobTemplate",
        livesNotFound: ({ config }) => [{ Name: "n123" }],
      }),
      awsResourceTest,
    ])());
  it("Preset", () =>
    pipe([
      () => ({
        config,
        groupType: "MediaConvert::Preset",
        livesNotFound: ({ config }) => [{ Name: "n123" }],
      }),
      awsResourceTest,
    ])());
  it.skip("Queue", () =>
    pipe([
      () => ({
        config,
        groupType: "MediaConvert::Queue",
        livesNotFound: ({ config }) => [{ Name: "n123" }],
      }),
      awsResourceTest,
    ])());
});
