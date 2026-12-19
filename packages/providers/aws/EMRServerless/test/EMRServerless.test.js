import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("EMRServerless", async function () {
  it("Application", () =>
    pipe([
      () => ({
        groupType: "EMRServerless::Application",
        livesNotFound: ({ config }) => [
          {
            applicationId: "123application12345",
          },
        ],
      }),
      awsResourceTest,
    ])());
});
