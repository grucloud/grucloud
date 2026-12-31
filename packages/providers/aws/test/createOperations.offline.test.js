import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { NodeHttpHandler } from "@grucloud/node-http-handler";
import { buildTags } from "../AwsCommon.js";
import { configProviderDefault } from "@grucloud/core/Common.js";
import {
  all,
  assign,
  eq,
  find,
  get,
  isEmpty,
  isString,
  last,
  omit,
  pick,
  pipe,
  prepend,
  size,
  split,
  tap,
  unless,
} from "riocuru";
import createEC2 from "../EC2/EC2Spec.js";
import createIVS from "../IVS/IVSSpec.js";
import createStorageGateway from "../StorageGateway/StorageGatewaySpec.js";
import createWAFv2 from "../WAFv2/WAFV2Spec.js";

// Resources whose AWS operation is not called create<Type>

const ACCOUNT = "123456789012";

const config = {
  ...configProviderDefault,
  region: "us-east-1",
  partition: "aws",
  accountId: () => ACCOUNT,
  projectName: "project",
  stage: "dev",
  providerName: "aws",
  retryDelay: 1,
  credentials: { accessKeyId: "key", secretAccessKey: "secret" },
};

const GatewayARN = `arn:aws:storagegateway:us-east-1:${ACCOUNT}:gateway/sgw-12A3456B`;

const lives = {
  getById: () => () => undefined,
  getByType: () => () => [{ name: "gateway", live: { GatewayARN } }],
};

const findSpec = ({ createSpecs, type }) =>
  pipe({}, createSpecs, find(eq(get("type"), type)));

const createClient = (spec) => spec.Client({ spec, config });

// Gives the answers one after the other, without any request to AWS
const mockAws = ({ t, answers }) =>
  t.mock.method(
    NodeHttpHandler.prototype,
    "handle",
    pipe(
      () => answers.shift(),
      unless(isString, JSON.stringify),
      (body) => ({ response: { statusCode: 200, headers: {}, body } })
    )
  );

const toPayload = ({ client, properties, dependencies = {} }) =>
  client.configDefault({
    name: "my-resource",
    namespace: "",
    properties,
    dependencies,
    config,
  });

const createResource = ({ client, payload }) =>
  client.create({ name: "my-resource", payload, programOptions: {}, lives });

const listResources = ({ client }) => client.getList({ lives, config });

const compareWithLive = ({ spec, payload, listed: [live] }) =>
  spec.compare({ ...spec, target: payload, live });

// Creates the resource, lists it, and compares it with what was asked
const deploy = pipe(
  assign({ handle: mockAws, spec: findSpec }),
  assign({ client: pipe(get("spec"), createClient) }),
  assign({ payload: toPayload }),
  tap(createResource),
  assign({ listed: listResources }),
  assign({
    diff: compareWithLive,
    request: get("handle.mock.calls.0.arguments.0"),
  })
);

const checkDeployed = tap(({ answers, diff, listed }) => {
  assert(isEmpty(answers), "an answer was not read");
  assert.equal(listed.length, 1);
  assert.equal(diff.hasDataDiff, false, JSON.stringify(diff.liveDiff));
});

// WAFv2::LoggingConfiguration
const WEB_ACL = `arn:aws:wafv2:us-east-1:${ACCOUNT}:regional/webacl/my-acl/1`;

const LOGGING = {
  ResourceArn: WEB_ACL,
  LogDestinationConfigs: [
    `arn:aws:logs:us-east-1:${ACCOUNT}:log-group:aws-waf-logs-1`,
  ],
};

const LOGGING_LIVE = {
  LoggingConfiguration: {
    ...LOGGING,
    ManagedByFirewallManager: false,
    LogType: "WAF_LOGS",
    LogScope: "CUSTOMER",
  },
};

const toLoggingConfiguration = (t) => ({
  t,
  createSpecs: createWAFv2,
  type: "LoggingConfiguration",
  properties: { LogDestinationConfigs: LOGGING.LogDestinationConfigs },
  dependencies: { webAcl: { live: { ARN: WEB_ACL } } },
  answers: [
    LOGGING_LIVE,
    LOGGING_LIVE,
    { LoggingConfigurations: [] },
    { LoggingConfigurations: [LOGGING] },
    LOGGING_LIVE,
  ],
});

// IVS::PlaybackKeyPair
const KEY_PAIR = {
  arn: `arn:aws:ivs:us-east-1:${ACCOUNT}:playback-key/1`,
  name: "my-resource",
  fingerprint: "98:0d",
};

const toPlaybackKeyPair = (t) => ({
  t,
  createSpecs: createIVS,
  type: "PlaybackKeyPair",
  properties: { name: "my-resource", publicKeyMaterial: "PUBLIC KEY" },
  answers: [
    { keyPair: KEY_PAIR },
    { keyPair: KEY_PAIR },
    { keyPairs: [KEY_PAIR] },
    { keyPair: KEY_PAIR },
  ],
});

// StorageGateway::Volume
const VolumeARN = `${GatewayARN}/volume/vol-1122AABB`;

const VOLUME_PROPERTIES = {
  NetworkInterfaceId: "10.1.1.1",
  TargetName: "my-volume",
  VolumeSizeInBytes: 1024,
};

const VOLUME = {
  VolumeARN,
  VolumeId: "vol-1122AABB",
  VolumeType: "CACHED",
  VolumeStatus: "AVAILABLE",
  VolumeSizeInBytes: 1024,
  VolumeiSCSIAttributes: { NetworkInterfaceId: "10.1.1.1", ChapEnabled: false },
  TargetName: "my-volume",
};

// The tags are read each time that the volume is
const NO_TAGS = { Tags: [] };

const toVolume = (t) => ({
  t,
  createSpecs: createStorageGateway,
  type: "Volume",
  properties: VOLUME_PROPERTIES,
  dependencies: { gateway: { live: { GatewayARN } } },
  answers: [
    { VolumeARN, TargetARN: `${GatewayARN}/target/1` },
    { CachediSCSIVolumes: [{ ...VOLUME, VolumeStatus: "CREATING" }] },
    NO_TAGS,
    { CachediSCSIVolumes: [VOLUME] },
    NO_TAGS,
    { VolumeInfos: [{ VolumeARN, GatewayARN }] },
    { CachediSCSIVolumes: [VOLUME] },
    NO_TAGS,
  ],
});

// EC2::NetworkInsightsAnalysis
const toAnalysis = prepend(
  "<networkInsightsAnalysisId>nia-1</networkInsightsAnalysisId><networkInsightsPathId>nip-1</networkInsightsPathId>"
);

const RUNNING = toAnalysis("<status>running</status>");
const SUCCEEDED = toAnalysis("<status>succeeded</status>");
const FAILED = toAnalysis(
  "<status>failed</status><statusMessage>no route</statusMessage>"
);

const toStarted = (analysis) =>
  `<StartNetworkInsightsAnalysisResponse><networkInsightsAnalysis>${analysis}</networkInsightsAnalysis></StartNetworkInsightsAnalysisResponse>`;

const toDescribed = (analysis) =>
  `<DescribeNetworkInsightsAnalysesResponse><networkInsightsAnalysisSet><item>${analysis}</item></networkInsightsAnalysisSet></DescribeNetworkInsightsAnalysesResponse>`;

const toNetworkInsightsAnalysis = ({ t, described }) => ({
  t,
  createSpecs: createEC2,
  type: "NetworkInsightsAnalysis",
  properties: {},
  dependencies: {
    networkInsightsPath: { live: { NetworkInsightsPathId: "nip-1" } },
  },
  answers: [toStarted(RUNNING), ...described.map(toDescribed)],
});

const bodyOf = pipe(get("body"), JSON.parse);

const targetOf = pipe(get(["headers", "x-amz-target"]), split("."), last);

const checkLoggingRequest = pipe(
  get("request"),
  all({ target: targetOf, input: bodyOf }),
  (actual) =>
    assert.deepEqual(actual, {
      target: "PutLoggingConfiguration",
      input: { LoggingConfiguration: LOGGING },
    })
);

const checkKeyPairRequest = pipe(
  get("request"),
  all({
    path: get("path"),
    tagName: pipe(bodyOf, get("tags.Name")),
    input: pipe(bodyOf, omit(["tags"])),
  }),
  (actual) =>
    assert.deepEqual(actual, {
      path: "/ImportPlaybackKeyPair",
      tagName: "my-resource",
      input: { name: "my-resource", publicKeyMaterial: "PUBLIC KEY" },
    })
);

const checkVolumeRequest = pipe(
  get("request"),
  all({
    target: targetOf,
    tokenSize: pipe(bodyOf, get("ClientToken"), size),
    input: pipe(bodyOf, omit(["ClientToken"])),
  }),
  (actual) =>
    assert.deepEqual(actual, {
      target: "CreateCachediSCSIVolume",
      tokenSize: 36,
      input: {
        ...VOLUME_PROPERTIES,
        GatewayARN,
        Tags: buildTags({ name: "my-resource", config }),
      },
    })
);

const checkVolumeLive = ({ client, listed: [live] }) => {
  assert.equal(live.GatewayARN, GatewayARN);
  assert.equal(client.findName({ lives, config })(live), "my-volume");
  assert.equal(client.findId({ lives, config })(live), VolumeARN);
};

// AWS gives no target name for a detached volume
const checkDetachedVolume = ({ client }) =>
  assert.equal(
    client.findName({ lives, config })({ VolumeARN, VolumeId: "vol-1122AABB" }),
    "vol-1122AABB"
  );

const checkAnalysisRequest = pipe(
  get("request.body"),
  (body) => new URLSearchParams(body),
  Object.fromEntries,
  tap(pipe(get("ClientToken"), assert)),
  pick(["Action", "NetworkInsightsPathId"]),
  (actual) =>
    assert.deepEqual(actual, {
      Action: "StartNetworkInsightsAnalysis",
      NetworkInsightsPathId: "nip-1",
    })
);

const updateResource = ({ spec, client, payload, diff, listed: [live] }) =>
  client.update({
    name: "my-resource",
    payload,
    diff,
    live,
    lives,
    compare: spec.compare,
    programOptions: {},
  });

describe("create operations", () => {
  it(
    "puts a WAFv2 LoggingConfiguration",
    pipe(toLoggingConfiguration, deploy, checkDeployed, checkLoggingRequest)
  );

  it("updates a WAFv2 LoggingConfiguration", (t) =>
    pipe(
      t,
      toLoggingConfiguration,
      deploy,
      assign({
        handle: pipe(
          () => ({ t, answers: [LOGGING_LIVE, LOGGING_LIVE] }),
          mockAws
        ),
      }),
      tap(updateResource),
      assign({ request: get("handle.mock.calls.0.arguments.0") }),
      checkLoggingRequest
    ));

  it(
    "imports an IVS PlaybackKeyPair",
    pipe(toPlaybackKeyPair, deploy, checkDeployed, checkKeyPairRequest)
  );

  it(
    "creates a cached StorageGateway Volume",
    pipe(
      toVolume,
      deploy,
      checkDeployed,
      tap(checkVolumeLive),
      tap(checkDetachedVolume),
      checkVolumeRequest
    )
  );

  it("starts an EC2 NetworkInsightsAnalysis, and waits for its end", (t) =>
    pipe(
      { t, described: [RUNNING, SUCCEEDED, SUCCEEDED] },
      toNetworkInsightsAnalysis,
      deploy,
      checkDeployed,
      checkAnalysisRequest
    ));

  it("fails with the message of an EC2 NetworkInsightsAnalysis", (t) =>
    assert.rejects(
      () =>
        pipe(
          { t, described: [RUNNING, FAILED] },
          toNetworkInsightsAnalysis,
          deploy
        ),
      { message: "no route" }
    ));
});
