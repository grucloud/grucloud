import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { pipe } from "riocuru";
import { createCost } from "../../AwsCost.js";
import { TransferServer } from "../TransferServer.js";

const { iamRolesWorkflow, workflows } = TransferServer({
  cost: createCost(),
}).dependencies;

const WORKFLOW_DETAILS = {
  OnUpload: [{ ExecutionRole: "arn:role-upload", WorkflowId: "w-upload" }],
  OnPartialUpload: [
    { ExecutionRole: "arn:role-partial", WorkflowId: "w-partial" },
  ],
};

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

// Without the dependency, the server can be created before its role
describe("Transfer Server", () => {
  it("depends on the roles of its workflows", () =>
    pipe(
      { WorkflowDetails: WORKFLOW_DETAILS },
      iamRolesWorkflow.dependencyIds({}),
      assertEqual(["arn:role-partial", "arn:role-upload"])
    ));

  it("depends on its workflows", () =>
    pipe(
      { WorkflowDetails: WORKFLOW_DETAILS },
      workflows.dependencyIds({}),
      assertEqual(["w-partial", "w-upload"])
    ));

  it("depends on no role without a workflow", () =>
    pipe(
      { Domain: "S3" },
      iamRolesWorkflow.dependencyIds({}),
      assertEqual(undefined)
    ));
});
