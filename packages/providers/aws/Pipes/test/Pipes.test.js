import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("Pipes", async function () {
  it("Pipe", () =>
    pipe([
      () => ({
        groupType: "Pipes::Pipe",
        livesNotFound: ({ config }) => [{ Name: "123456789012" }],
      }),
      awsResourceTest,
    ])());
});
