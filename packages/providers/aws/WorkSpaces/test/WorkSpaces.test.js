import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("WorkSpaces", async function () {
  it("Directory", () =>
    pipe([
      () => ({
        groupType: "WorkSpaces::Directory",
        livesNotFound: ({ config }) => [{ DirectoryId: "d-1234567890" }],
      }),
      awsResourceTest,
    ])());
  it("IpGroup", () =>
    pipe([
      () => ({
        groupType: "WorkSpaces::IpGroup",
        livesNotFound: ({ config }) => [{ GroupId: "wsipg-4lg9qdh9y" }],
      }),
      awsResourceTest,
    ])());
  it("Workspace", () =>
    pipe([
      () => ({
        groupType: "WorkSpaces::Workspace",
        livesNotFound: ({ config }) => [{ WorkspaceId: "ws-xgydcfbqc" }],
      }),
      awsResourceTest,
    ])());
});
