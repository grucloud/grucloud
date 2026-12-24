import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("AppIntegrations", function () {
  it(
    "DataIntegration",
    pipe(
      () => ({
        groupType: "AppIntegrations::DataIntegration",
        livesNotFound: ({ config }) => [{ Id: "a123" }],
      }),
      awsResourceTest
    )
  );
  it(
    "EventIntegration",
    pipe(
      () => ({
        groupType: "AppIntegrations::EventIntegration",
        livesNotFound: ({ config }) => [{ Name: "a123" }],
      }),
      awsResourceTest
    )
  );
});
