import assert from "node:assert/strict";
import { describe, it, mock } from "node:test";
import { applyTo, get, pipe, tap } from "riocuru";
import { AwsClient } from "../../AwsClient.js";
import { MemoryDBParameterGroup } from "../MemoryDBParameterGroup.js";

const spec = {
  ...MemoryDBParameterGroup({}),
  groupType: "MemoryDB::ParameterGroup",
};

const PAYLOAD = { ParameterGroupName: "my-group", Family: "memorydb_redis7" };

const PARAMETERS = [{ ParameterName: "activedefrag", ParameterValue: "yes" }];

const createEndpoint = () => ({
  createParameterGroup: () => ({ ParameterGroup: { Name: "my-group" } }),
  updateParameterGroup: mock.fn(() => ({})),
});

const createGroup = (payload) => (endpoint) =>
  pipe(
    { endpoint: () => endpoint },
    get("endpoint"),
    AwsClient({ spec, config: { region: "us-east-1" } }),
    ({ create }) => create(spec.create),
    applyTo({
      name: "my-group",
      payload,
      programOptions: {},
      resolvedDependencies: {},
      dependencies: () => ({}),
      lives: {},
    })
  );

// What is sent to change the parameters
const getUpdates = (payload) =>
  pipe(
    {},
    createEndpoint,
    tap(createGroup(payload)),
    ({ updateParameterGroup }) =>
      updateParameterGroup.mock.calls.map(({ arguments: [params] }) => params)
  );

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

describe("MemoryDB::ParameterGroup", () => {
  it("creates a group with the default parameters", () =>
    pipe(PAYLOAD, getUpdates, assertEqual([])));

  it("sets the parameters after the creation", () =>
    pipe(
      { ...PAYLOAD, ParameterNameValues: PARAMETERS },
      getUpdates,
      assertEqual([{ ...PAYLOAD, ParameterNameValues: PARAMETERS }])
    ));
});
