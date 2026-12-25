import assert from "node:assert/strict";
import { describe, it, mock } from "node:test";
import { get, pipe, pluck, tap } from "riocuru";
import { AwsClient } from "../AwsClient.js";
import { LambdaLayer } from "../Lambda/Layer.js";

const spec = LambdaLayer();

const { getById, getList } = spec;

// What listLayers and listLayerVersions return: there is no description
const version = {
  LayerVersionArn: "arn:aws:lambda:us-east-1:123456789012:layer:my-layer:2",
  Version: 2,
  CompatibleRuntimes: ["nodejs"],
};

const LayerName = "my-layer";

const Content = { CodeSize: 143 };

const Description = "My Layer";

const described = { ...version, Content, Description };

const noPolicy = Object.assign(new Error("No policy is associated"), {
  name: "ResourceNotFoundException",
});

const endpoint = () => ({
  getLayerVersionByArn: () => Promise.resolve(described),
  getLayerVersionPolicy: () => Promise.reject(noPolicy),
});

const policy = {
  Version: "2012-10-17",
  Statement: [
    { Sid: "share", Effect: "Allow", Principal: "*", Action: "lambda:Get" },
  ],
};

const policyResponse = { Policy: JSON.stringify(policy) };

const endpointWithPolicy = () => ({
  ...endpoint(),
  getLayerVersionPolicy: () => Promise.resolve(policyResponse),
});

// The pages of versions, by marker
const createLayer = (pages) => ({
  listLayerVersions: ({ Marker = "first" }) => Promise.resolve(pages[Marker]),
  deleteLayerVersion: mock.fn(() => Promise.resolve({})),
});

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

const assertDeleted = (expected) =>
  pipe(
    get("deleteLayerVersion.mock.calls"),
    pluck("arguments[0].VersionNumber"),
    assertEqual(expected)
  );

const destroy = (layer) =>
  AwsClient({ spec, config: {} })(() => layer).destroy({
    ...spec.destroy,
    ignoreErrorCodes: spec.ignoreErrorCodes,
  })({ name: LayerName, live: { LayerName, Version: 5 }, lives: {} });

const assertLayer = (live) => {
  assert.equal(live.Description, Description);
  assert.equal(live.LayerName, LayerName);
  assert.equal(live.Version, version.Version);
  assert.deepEqual(live.CompatibleRuntimes, version.CompatibleRuntimes);
  assert.deepEqual(live.Content, Content);
};

describe("Lambda::Layer", () => {
  it("has its description when it is listed", () =>
    pipe(
      { LayerName, LatestMatchingVersion: version },
      getList.decorate({ endpoint }),
      assertLayer
    ));

  it("has its description when it is read", () =>
    pipe(
      version,
      getById.decorate({ live: { LayerName }, endpoint }),
      assertLayer
    ));

  it("reads its policy", () =>
    pipe(
      { LayerName, LatestMatchingVersion: version },
      getList.decorate({ endpoint: endpointWithPolicy }),
      ({ Policy }) => assert.deepEqual(Policy, policy)
    ));

  it("deletes all its versions", () =>
    pipe(
      {
        first: {
          LayerVersions: [{ Version: 5 }, { Version: 4 }],
          NextMarker: "second",
        },
        second: { LayerVersions: [{ Version: 2 }] },
      },
      createLayer,
      tap(destroy),
      assertDeleted([4, 2, 5])
    ));

  it("deletes its only version once", () =>
    pipe(
      { first: { LayerVersions: [{ Version: 5 }] } },
      createLayer,
      tap(destroy),
      assertDeleted([5])
    ));
});
