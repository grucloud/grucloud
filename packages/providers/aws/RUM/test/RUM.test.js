import assert from "node:assert";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("RUM", async function () {
  it("AppMonitor", () =>
    pipe(
      () => ({
        groupType: "RUM::AppMonitor",
        livesNotFound: ({ config }) => [{ Name: "d123" }],
      }),
      awsResourceTest
    )());
  it("MetricsDestination", () =>
    pipe(
      () => ({
        groupType: "RUM::MetricsDestination",
        livesNotFound: ({ config }) => [
          { AppMonitorName: "d123", Destination: "CloudWatch" },
        ],
      }),
      awsResourceTest
    )());
});
