import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("Fis", async function () {
  it("ExperimentTemplate", () =>
    pipe([
      () => ({
        groupType: "Fis::ExperimentTemplate",
        livesNotFound: ({ config }) => [
          {
            id: "i1234",
          },
        ],
      }),
      awsResourceTest,
    ])());
});
