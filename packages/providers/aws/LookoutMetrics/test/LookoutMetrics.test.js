import assert from "node:assert";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

const config = () => ({ includeGroups: ["LookoutMetrics"] });

describe("LookoutMetrics", async function () {
  it.skip("Alert", () =>
    pipe(
      () => ({
        config,
        groupType: "LookoutMetrics::Alert",
        livesNotFound: ({ config }) => [{}],
      }),
      awsResourceTest
    )());
  it.skip("AnomalyDetector", () =>
    pipe(
      () => ({
        config,
        groupType: "LookoutMetrics::AnomalyDetector",
        livesNotFound: ({ config }) => [{}],
      }),
      awsResourceTest
    )());
});
