import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { eq, find, get, omit, pipe } from "riocuru";
import createSpecs from "../RdsSpec.js";

const findSpec = (type) => pipe(createSpecs(), find(eq(get("type"), type)));

const cluster = findSpec("DBCluster");
const instance = findSpec("DBInstance");

const toCode = (spec) =>
  pipe(
    spec.filterLive({ lives: [], providerConfig: {} }),
    omit(spec.omitProperties)
  );

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

// The AWS Emulator returns them, AWS does not
describe("RDS default values in gencode", () => {
  it("are not written for a cluster", () =>
    pipe(
      {
        Engine: "aurora-mysql",
        BacktrackWindow: 0,
        GlobalWriteForwardingRequested: false,
        MonitoringInterval: 0,
      },
      toCode(cluster),
      assertEqual({ Engine: "aurora-mysql" })
    ));

  it("the other values are written for a cluster", () =>
    pipe(
      {
        BacktrackWindow: 3600,
        GlobalWriteForwardingRequested: true,
        MonitoringInterval: 60,
      },
      toCode(cluster),
      assertEqual({
        BacktrackWindow: 3600,
        GlobalWriteForwardingRequested: true,
        MonitoringInterval: 60,
      })
    ));

  // createDBInstance does not have it
  it("the replications of the backups of an instance are not written", () =>
    pipe(
      {
        Engine: "aurora-mysql",
        DBInstanceAutomatedBackupsReplications: [],
      },
      toCode(instance),
      get("DBInstanceAutomatedBackupsReplications"),
      assertEqual(undefined)
    ));
});
