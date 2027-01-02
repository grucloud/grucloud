import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { identity, pipe, reject } from "riocuru";
import { AwsClient } from "../../AwsClient.js";
import { GlueDevEndpoint } from "../GlueDevEndpoint.js";
import { createCost } from "../../AwsCost.js";

const spec = GlueDevEndpoint({ cost: createCost(), compare: identity });

// The answer of AWS to listDevEndpoints is the error with this name
const listDevEndpoints = (name) =>
  pipe(
    () => () => ({
      listDevEndpoints: pipe(
        () => Object.assign(new Error("UnknownError"), { name }),
        reject
      ),
    }),
    AwsClient({
      spec,
      config: {},
      getContext: () => ({}),
      getEndpointConfig: () => ({}),
    }),
    ({ getList }) => getList(spec.getList)({ lives: {} })
  )();

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

describe("Glue::DevEndpoint", () => {
  // AWS does not support the Glue versions of the development endpoints any more
  it("has no resources when AWS answers InternalFailure", () =>
    pipe("InternalFailure", listDevEndpoints, assertEqual([])));

  it("has no resources when the access is denied", () =>
    pipe("AccessDeniedException", listDevEndpoints, assertEqual([])));

  it("reports the other errors", () =>
    assert.rejects(listDevEndpoints("ExpiredTokenException"), {
      name: "ExpiredTokenException",
    }));
});
