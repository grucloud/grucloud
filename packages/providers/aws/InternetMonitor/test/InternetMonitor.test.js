import assert from "node:assert";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("InternetMonitor", async function () {
  it("Monitor", () =>
    pipe(
      () => ({
        groupType: "InternetMonitor::Monitor",
        livesNotFound: ({ config }) => [{ MonitorName: "m123" }],
        skipGetById: true,
        skipGetByName: true,
      }),
      awsResourceTest
    )());
});
