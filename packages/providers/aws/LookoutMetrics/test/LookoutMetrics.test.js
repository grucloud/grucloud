import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

const config = () => ({ includeGroups: ["LookoutMetrics"] });

describe("LookoutMetrics", async function () {
  it.skip("Alert", () =>
    pipe([
      () => ({
        config,
        groupType: "LookoutMetrics::Alert",
        livesNotFound: ({ config }) => [{}],
      }),
      awsResourceTest,
    ])());
  it.skip("AnomalyDetector", () =>
    pipe([
      () => ({
        config,
        groupType: "LookoutMetrics::AnomalyDetector",
        livesNotFound: ({ config }) => [{}],
      }),
      awsResourceTest,
    ])());
});
