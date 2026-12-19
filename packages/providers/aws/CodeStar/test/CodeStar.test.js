import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("CodeStar", async function () {
  it("Project", () =>
    pipe([
      () => ({
        groupType: "CodeStar::Project",
        livesNotFound: ({ config }) => [
          {
            id: "i123",
          },
        ],
      }),
      awsResourceTest,
    ])());
});
