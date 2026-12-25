import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

const config = () => ({ includeGroups: ["MediaConvert"] });

describe("MediaConvert", function () {
  it(
    "JobTemplate",
    pipe(
      () => ({
        config,
        groupType: "MediaConvert::JobTemplate",
        livesNotFound: ({ config }) => [{ Name: "n123" }],
      }),
      awsResourceTest
    )
  );
  it(
    "Preset",
    pipe(
      () => ({
        config,
        groupType: "MediaConvert::Preset",
        livesNotFound: ({ config }) => [{ Name: "n123" }],
      }),
      awsResourceTest
    )
  );
  it.skip(
    "Queue",
    pipe(
      () => ({
        config,
        groupType: "MediaConvert::Queue",
        livesNotFound: ({ config }) => [{ Name: "n123" }],
      }),
      awsResourceTest
    )
  );
});
