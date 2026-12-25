import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("InternetMonitor", function () {
  it(
    "Monitor",
    pipe(
      () => ({
        groupType: "InternetMonitor::Monitor",
        livesNotFound: ({ config }) => [{ MonitorName: "m123" }],
        skipGetById: true,
        skipGetByName: true,
      }),
      awsResourceTest
    )
  );
});
