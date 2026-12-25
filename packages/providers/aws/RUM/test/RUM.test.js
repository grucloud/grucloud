import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("RUM", function () {
  it(
    "AppMonitor",
    pipe(
      () => ({
        groupType: "RUM::AppMonitor",
        livesNotFound: ({ config }) => [{ Name: "d123" }],
      }),
      awsResourceTest
    )
  );
  it(
    "MetricsDestination",
    pipe(
      () => ({
        groupType: "RUM::MetricsDestination",
        livesNotFound: ({ config }) => [
          { AppMonitorName: "d123", Destination: "CloudWatch" },
        ],
      }),
      awsResourceTest
    )
  );
});
