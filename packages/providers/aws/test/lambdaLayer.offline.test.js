import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { describe, it, mock } from "node:test";
import {
  all,
  callProp,
  get,
  identity,
  noop,
  pipe,
  pluck,
  size,
  tap,
} from "riocuru";
import { AwsClient } from "../AwsClient.js";
import { generateCode } from "../gencodeTester.js";
import { LambdaLayer } from "../Lambda/Layer.js";
import { createZipBuffer } from "../zip.js";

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

const ZipFile = Buffer.from("zip");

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

const readZip = pipe(
  () => ({ localPath: import.meta.dirname }),
  createZipBuffer,
  callProp("toString", "base64")
);

// The layer as gencode finds it in the inventory
const toLive = pipe(
  all({ Description: identity, Data: readZip }),
  ({ Description, Data }) => ({
    ...version,
    LayerName,
    Description,
    Content: { Data },
  })
);

const generateLayer = ({ t, description }) =>
  pipe(
    description,
    toLive,
    (live) => ({
      spec: { ...spec, group: "Lambda", groupType: "Lambda::Layer" },
      lives: [live],
    }),
    tap(() => t.mock.method(console, "log", noop)),
    generateCode,
    (directory) => readFile(path.join(directory, "resources.js"), "utf-8")
  );

const assertMatch = (expected) => (actual) => assert.match(actual, expected);

const CompatibleRuntimes = ["nodejs"];

const withContent = (Content) => (properties) => ({
  CompatibleRuntimes,
  Content,
  ...properties,
});

// Is there something to update, between resources.js and AWS ?
const hasDiff = pipe(
  all({
    target: pipe(get("target"), withContent({ ZipFile })),
    live: pipe(get("live"), withContent({ CodeSize: size(ZipFile) })),
    propertiesDefault: () => spec.propertiesDefault,
    lives: () => ({}),
    config: () => ({}),
  }),
  spec.compare,
  get("hasDataDiff")
);

describe("Lambda::Layer", () => {
  it("gencode does not write an empty description", (t) =>
    pipe({ t, description: "" }, generateLayer, (code) => {
      assert.match(code, /LayerName: "my-layer"/);
      assert.doesNotMatch(code, /Description/);
    }));

  it("gencode writes a description", (t) =>
    pipe(
      { t, description: Description },
      generateLayer,
      assertMatch(/Description: "My Layer"/)
    ));

  it("no description is the same as an empty one", () =>
    pipe(
      { target: {}, live: { Description: "" } },
      hasDiff,
      assertEqual(false)
    ));

  it("sees that the description was removed", () =>
    pipe({ target: {}, live: { Description } }, hasDiff, assertEqual(true)));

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
