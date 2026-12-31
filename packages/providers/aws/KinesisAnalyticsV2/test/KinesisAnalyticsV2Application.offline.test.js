import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { get, pipe } from "riocuru";
import { compareAws } from "../../AwsCommon.js";
import { readOmitted } from "../../omittedTester.js";
import { KinesisAnalyticsV2Application } from "../KinesisAnalyticsV2Application.js";
import createKinesisAnalyticsV2 from "../KinesisAnalyticsV2Spec.js";

const spec = {
  compare: compareAws({})({}),
  ...KinesisAnalyticsV2Application(),
  ...readOmitted({
    createSpecs: createKinesisAnalyticsV2,
    type: "Application",
  }),
};

const assertEqual = (expected) => (actual) => assert.equal(actual, expected);

const createApplication = ({ start, mode = "STREAMING" }) => ({
  ApplicationName: "my-app",
  ApplicationMode: mode,
  ApplicationMaintenanceConfigurationDescription: {
    ApplicationMaintenanceWindowStartTime: start,
  },
});

const LIVE = createApplication({ start: "06:00" });

const hasDiff = pipe(
  createApplication,
  (target) => ({ ...spec, target, live: LIVE }),
  spec.compare,
  get("hasDataDiff")
);

describe("KinesisAnalyticsV2 Application", () => {
  // AWS chooses it, an application cannot be created with it
  it("ignores the maintenance window", () =>
    pipe({ start: "03:00" }, hasDiff, assertEqual(false)));

  it("finds another mode", () =>
    pipe({ start: "06:00", mode: "INTERACTIVE" }, hasDiff, assertEqual(true)));
});
