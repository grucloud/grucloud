import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("MWAA", async function () {
  it("Environment", () =>
    pipe([
      () => ({
        groupType: "MWAA::Environment",
        livesNotFound: ({ config }) => [
          {
            Name: "env",
          },
        ],
      }),
      awsResourceTest,
    ])());
});
