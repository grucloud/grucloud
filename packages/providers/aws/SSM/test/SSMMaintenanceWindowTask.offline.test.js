import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { pick, pipe } from "riocuru";
import { SSMMaintenanceWindowTask } from "../SSMMaintenanceWindowTask.js";
import { createCost } from "../../AwsCost.js";

const spec = SSMMaintenanceWindowTask({ cost: createCost() });

const toCode = spec.filterLive({
  lives: [],
  providerConfig: { accountId: () => "123456789012", region: "us-east-1" },
});

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

const task = { TaskType: "AUTOMATION", MaxConcurrency: "1", MaxErrors: "1" };

describe("SSM MaintenanceWindowTask", () => {
  // AWS and the AWS Emulator add them, they have no effect
  it("gencode does not write the limits of a task without targets", () =>
    pipe(
      { ...task, Targets: [] },
      toCode,
      assertEqual({ TaskType: "AUTOMATION" })
    ));

  it("gencode does not write the limits when targets are not returned", () =>
    pipe(task, toCode, assertEqual({ TaskType: "AUTOMATION" })));

  // They are required there
  it("gencode writes the limits of a task with targets", () =>
    pipe(
      { ...task, Targets: [{ Key: "InstanceIds", Values: [] }] },
      toCode,
      pick(["MaxConcurrency", "MaxErrors"]),
      assertEqual({ MaxConcurrency: "1", MaxErrors: "1" })
    ));
});
