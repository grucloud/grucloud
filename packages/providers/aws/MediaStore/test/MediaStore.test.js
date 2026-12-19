import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

const config = () => ({ includeGroups: ["MediaStore"] });

describe("MediaStore", async function () {
  it("Container", () =>
    pipe([
      () => ({
        config,
        groupType: "MediaStore::Container",
        livesNotFound: ({ config }) => [{ ContainerName: "c123" }],
      }),
      awsResourceTest,
    ])());
});
