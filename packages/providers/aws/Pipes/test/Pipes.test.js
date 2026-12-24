import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("Pipes", function () {
  it(
    "Pipe",
    pipe(
      () => ({
        groupType: "Pipes::Pipe",
        livesNotFound: ({ config }) => [{ Name: "123456789012" }],
      }),
      awsResourceTest
    )
  );
});
