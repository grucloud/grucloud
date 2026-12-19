import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

const config = () => ({ includeGroups: ["MediaPackage"] });

describe("MediaPackage", async function () {
  it("Channel", () =>
    pipe([
      () => ({
        config,
        groupType: "MediaPackage::Channel",
        livesNotFound: ({ config }) => [{ Id: "n123" }],
      }),
      awsResourceTest,
    ])());
  it("OriginEndpoint", () =>
    pipe([
      () => ({
        config,
        groupType: "MediaPackage::OriginEndpoint",
        livesNotFound: ({ config }) => [{ Id: "n123" }],
      }),
      awsResourceTest,
    ])());
});
