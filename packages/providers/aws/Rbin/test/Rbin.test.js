import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("Rbin", async function () {
  it("Rule", () =>
    pipe([
      () => ({
        groupType: "Rbin::Rule",
        livesNotFound: ({ config }) => [
          {
            Identifier: "12345678901",
          },
        ],
      }),
      awsResourceTest,
    ])());
});
