import assert from "node:assert/strict";
import { describe, it, mock } from "node:test";
import { applyTo, get, isEmpty, pipe, switchCase, tap } from "riocuru";
import { AwsClient } from "../../AwsClient.js";
import { createCost } from "../../AwsCost.js";
import { MemoryDBParameterGroup } from "../MemoryDBParameterGroup.js";

const spec = {
  ...MemoryDBParameterGroup({ cost: createCost() }),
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

const ACLLOG = { Name: "acllog-max-len", Value: "64" };

// A parameter that gc does not know
const NEW_DEFAULT = { Name: "new-default", Value: "1" };

const rejectWith = (name) => () =>
  Promise.reject(Object.assign(new Error(name), { name }));

const describeParameters = (groups) =>
  switchCase(
    () => isEmpty(groups),
    rejectWith("Denied"),
    ({ ParameterGroupName }) => groups[ParameterGroupName],
    ({ ParameterGroupName }) => ({ Parameters: groups[ParameterGroupName] }),
    rejectWith("ParameterGroupNotFoundFault")
  );

// What gc reads, from { the name of a group: its parameters }
const readParameters = (groups) =>
  pipe(
    {
      endpoint: () => ({
        describeParameters: describeParameters(groups),
        listTags: () => ({ TagList: [] }),
      }),
      config: {},
    },
    spec.getById.decorate,
    applyTo({ Name: "my-group", Family: "memorydb_redis7", ARN: "arn" }),
    get("ParameterNameValues")
  );

describe("MemoryDB::ParameterGroup", () => {
  it("creates a group with the default parameters", () =>
    pipe(PAYLOAD, getUpdates, assertEqual([])));

  it("sets the parameters after the creation", () =>
    pipe(
      { ...PAYLOAD, ParameterNameValues: PARAMETERS },
      getUpdates,
      assertEqual([{ ...PAYLOAD, ParameterNameValues: PARAMETERS }])
    ));

  it("only reads the parameters which differ from the default group", () =>
    pipe(
      {
        "my-group": [ACLLOG, NEW_DEFAULT],
        "default.memorydb-redis7": [{ ...ACLLOG, Value: "128" }, NEW_DEFAULT],
      },
      readParameters,
      assertEqual([{ ParameterName: "acllog-max-len", ParameterValue: "64" }])
    ));

  it("uses the known defaults without a default group", () =>
    pipe(
      { "my-group": [{ ...ACLLOG, Value: "128" }, NEW_DEFAULT] },
      readParameters,
      assertEqual([{ ParameterName: "new-default", ParameterValue: "1" }])
    ));

  it("reports the other errors", () =>
    assert.rejects(() => readParameters({}), { name: "Denied" }));
});
