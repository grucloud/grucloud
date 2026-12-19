import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("Scheduler", async function () {
  it("Schedule", () =>
    pipe([
      () => ({
        groupType: "Scheduler::Schedule",
        livesNotFound: ({ config }) => [
          { Name: "c123", ClientToken: "9cd3d11e-6054-4c6b-86f3-f9ab016087fa" },
        ],
      }),
      awsResourceTest,
    ])());
  it("ScheduleGroup", () =>
    pipe([
      () => ({
        groupType: "Scheduler::ScheduleGroup",
        livesNotFound: ({ config }) => [{ Name: "c123" }],
      }),
      awsResourceTest,
    ])());
});
