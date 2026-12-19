import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("InternetMonitor", async function () {
  it("Monitor", () =>
    pipe([
      () => ({
        groupType: "InternetMonitor::Monitor",
        livesNotFound: ({ config }) => [{ MonitorName: "m123" }],
        skipGetById: true,
        skipGetByName: true,
      }),
      awsResourceTest,
    ])());
});
