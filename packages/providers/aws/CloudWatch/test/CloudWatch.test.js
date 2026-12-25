import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("CloudWatch", function () {
  it(
    "CompositeAlarm",
    pipe(
      () => ({
        groupType: "CloudWatch::CompositeAlarm",
        livesNotFound: ({ config }) => [{ AlarmName: "a123" }],
      }),
      awsResourceTest
    )
  );
  it(
    "Dashboard",
    pipe(
      () => ({
        groupType: "CloudWatch::Dashboard",
        livesNotFound: ({ config }) => [{ DashboardName: "a123" }],
      }),
      awsResourceTest
    )
  );
  it(
    "MetricAlarm",
    pipe(
      () => ({
        groupType: "CloudWatch::MetricAlarm",
        livesNotFound: ({ config }) => [{ AlarmName: "api-12345" }],
      }),
      awsResourceTest
    )
  );
  it(
    "MetricStream",
    pipe(
      () => ({
        groupType: "CloudWatch::MetricStream",
        livesNotFound: ({ config }) => [{ Name: "api-12345" }],
      }),
      awsResourceTest
    )
  );
});
