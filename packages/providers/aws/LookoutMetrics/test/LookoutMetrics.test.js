import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

const config = () => ({ includeGroups: ["LookoutMetrics"] });

describe("LookoutMetrics", function () {
  it.skip(
    "Alert",
    pipe(
      () => ({
        config,
        groupType: "LookoutMetrics::Alert",
        livesNotFound: ({ config }) => [{}],
      }),
      awsResourceTest
    )
  );
  it.skip(
    "AnomalyDetector",
    pipe(
      () => ({
        config,
        groupType: "LookoutMetrics::AnomalyDetector",
        livesNotFound: ({ config }) => [{}],
      }),
      awsResourceTest
    )
  );
});
