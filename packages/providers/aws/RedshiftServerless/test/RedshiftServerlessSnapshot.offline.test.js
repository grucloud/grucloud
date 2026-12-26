import assert from "node:assert/strict";
import { describe, it, mock } from "node:test";
import { applyTo, get, omit, pipe, size, tap, tryCatch } from "riocuru";
import { AwsClient } from "../../AwsClient.js";
import { RedshiftServerlessSnapshot } from "../RedshiftServerlessSnapshot.js";

const NO_WORKGROUP =
  "You can't create a snapshot because there isn't a workgroup created for the namespace.";

const spec = {
  ...RedshiftServerlessSnapshot(),
  groupType: "RedshiftServerless::Snapshot",
};

const PAYLOAD = { snapshotName: "my-snapshot", namespaceName: "default" };

// Without the wait between two attempts
const config = { region: "us-east-1", retryDelay: 1 };

// The first creation is refused
const createEndpoint = (message) => ({
  createSnapshot: mock.fn(
    () => ({ snapshot: PAYLOAD }),
    () => Promise.reject(new Error(message)),
    { times: 1 }
  ),
});

const createOptions = pipe(spec, get("create"), omit(["isInstanceUp"]));

const createSnapshot = (endpoint) =>
  pipe(
    { endpoint: () => endpoint },
    get("endpoint"),
    AwsClient({ spec, config }),
    ({ create }) => create(createOptions),
    applyTo({
      name: "my-snapshot",
      payload: PAYLOAD,
      programOptions: {},
      resolvedDependencies: {},
      dependencies: () => ({}),
      lives: {},
    })
  );

const countAttempts = pipe(
  createEndpoint,
  tap(tryCatch(createSnapshot, get("message"))),
  get("createSnapshot.mock.calls"),
  size
);

const assertEqual = (expected) => (actual) => assert.equal(actual, expected);

describe("RedshiftServerless::Snapshot", () => {
  // It is created at the same time, and the snapshot does not depend on it
  it("waits for the workgroup of its namespace", () =>
    pipe(NO_WORKGROUP, countAttempts, assertEqual(2)));

  it("fails at once with another error", () =>
    pipe("The namespace does not exist", countAttempts, assertEqual(1)));
});
