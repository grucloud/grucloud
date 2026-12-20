import assert from "node:assert";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("Pipes", async function () {
  it("Pipe", () =>
    pipe(
      () => ({
        groupType: "Pipes::Pipe",
        livesNotFound: ({ config }) => [{ Name: "123456789012" }],
      }),
      awsResourceTest
    )());
});
