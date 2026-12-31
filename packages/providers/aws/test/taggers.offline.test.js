// What the resources send to remove their tags, and how they find that the tags changed
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  applyTo,
  assign,
  callProp,
  eq,
  find,
  first,
  get,
  map,
  objOf,
  pick,
  pipe,
  tap,
} from "riocuru";
import ACMPCASpec from "../ACMPCA/ACMPCASpec.js";
import APIGatewaySpec from "../APIGateway/ApiGatewaySpec.js";
import AppConfigSpec from "../AppConfig/AppConfigSpec.js";
import AppIntegrationsSpec from "../AppIntegrations/AppIntegrationsSpec.js";
import CloudTrailSpec from "../CloudTrail/CloudTrailSpec.js";
import CodeBuildSpec from "../CodeBuild/CodeBuildSpec.js";
import CodeStarNotificationsSpec from "../CodeStarNotifications/CodeStarNotificationsSpec.js";
import DAXSpec from "../DAX/DAXSpec.js";
import { assignConsumerTags } from "../Kinesis/KinesisCommon.js";
import KeyspacesSpec from "../Keyspaces/KeyspacesSpec.js";
import MWAASpec from "../MWAA/MWAASpec.js";
import OSISSpec from "../OSIS/OSISSpec.js";
import ServiceCatalogSpec from "../ServiceCatalog/ServiceCatalogSpec.js";
import SSMSpec from "../SSM/SSMSpec.js";
import { createTagReader } from "../AwsTagger.js";

const CONFIG = {
  accountId: () => "123456789012",
  partition: "aws",
  region: "us-east-1",
};

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

const findSpec = ({ createSpecs, type }) =>
  pipe({}, createSpecs, find(eq(get("type"), type)));

const REMOVED = ["old"];

const NOTHING = {};

const UNTAGS = [
  {
    createSpecs: AppConfigSpec,
    type: "Application",
    live: { Id: "1", Arn: "arn" },
    expected: {
      ResourceArn: "arn",
      TagKeys: REMOVED,
    },
  },
  {
    createSpecs: MWAASpec,
    type: "Environment",
    live: { Arn: "arn" },
    expected: { ResourceArn: "arn", tagKeys: REMOVED },
  },
  {
    createSpecs: DAXSpec,
    type: "Cluster",
    live: { ClusterArn: "arn" },
    expected: { ResourceName: "arn", TagKeys: REMOVED },
  },
  {
    createSpecs: CloudTrailSpec,
    type: "Trail",
    live: { TrailARN: "arn" },
    method: "removeTags",
    expected: { ResourceId: "arn", TagsList: [{ Key: "old" }] },
  },
  {
    createSpecs: ACMPCASpec,
    type: "CertificateAuthority",
    live: { CertificateAuthorityArn: "arn" },
    method: "untagCertificateAuthority",
    expected: { CertificateAuthorityArn: "arn", Tags: [{ Key: "old" }] },
  },
  {
    // It also wants the values
    createSpecs: KeyspacesSpec,
    type: "Keyspace",
    live: {
      resourceArn: "arn",
      tags: [
        { key: "kept", value: "1" },
        { key: "old", value: "2" },
      ],
    },
    expected: { resourceArn: "arn", tags: [{ key: "old", value: "2" }] },
  },
  {
    createSpecs: ServiceCatalogSpec,
    type: "Portfolio",
    live: { Id: "port-1" },
    method: "updatePortfolio",
    expected: { Id: "port-1", RemoveTags: REMOVED },
  },
];

const removeTags = ({ spec, method, live, send }) =>
  pipe(
    { config: CONFIG },
    spec.operations.tagger,
    callProp("untagResource", { endpoint: () => ({ [method]: send }) }),
    applyTo({ live }),
    applyTo(REMOVED)
  );

const testUntag = ({ expected, method = "untagResource", ...params }) =>
  it(`removes the tags of ${params.type}`, (t) =>
    pipe(
      params,
      assign({
        method: () => method,
        send: () => t.mock.fn(() => Promise.resolve(NOTHING)),
        spec: findSpec,
      }),
      tap(removeTags),
      get("send.mock.calls.0.arguments"),
      assertEqual([expected])
    ));

const MAPS = {
  live: { Tags: { kept: "1", old: "2" } },
  target: { Tags: { kept: "1" } },
};

const LISTS = {
  live: {
    Tags: [
      { Key: "kept", Value: "1" },
      { Key: "old", Value: "2" },
    ],
  },
  target: { Tags: [{ Key: "kept", Value: "1" }] },
};

const COMPARISONS = [
  { createSpecs: OSISSpec, type: "Pipeline", tags: LISTS },
  { createSpecs: AppIntegrationsSpec, type: "EventIntegration", tags: MAPS },
  { createSpecs: AppIntegrationsSpec, type: "DataIntegration", tags: MAPS },
  {
    createSpecs: CodeStarNotificationsSpec,
    type: "NotificationRule",
    tags: MAPS,
  },
];

const compareWith = (params) =>
  callProp("compare", {
    propertiesDefault: {},
    lives: {},
    config: CONFIG,
    ...params,
  });

const testCompare = ({ createSpecs, type, tags }) =>
  it(`finds the tags which are removed from ${type}`, () =>
    pipe(
      { createSpecs, type },
      findSpec,
      compareWith(tags),
      get("tags.removedKeys"),
      assertEqual(REMOVED)
    ));

const readAuthority = ({ listTags }) =>
  pipe(
    { createSpecs: ACMPCASpec, type: "CertificateAuthority" },
    findSpec,
    get("operations.model.getById"),
    callProp("decorate", { endpoint: () => ({ listTags }) }),
    applyTo({ Arn: "arn", Type: "ROOT" }),
    get("Tags")
  );

const listTags = pipe(
  ({ CertificateAuthorityArn }) => [
    { Key: "arn", Value: CertificateAuthorityArn },
  ],
  objOf("Tags"),
  (output) => Promise.resolve(output)
);

const refuse = () => Promise.reject(new Error("AccessDeniedException"));

const NEW_TAGS = [{ key: "kept", value: "1" }];

const changeProject =
  ({ method, value }) =>
  ({ spec, send }) =>
    pipe(
      { config: CONFIG },
      spec.operations.tagger,
      callProp(method, { endpoint: () => ({ updateProject: send }) }),
      applyTo({ live: { name: "project" } }),
      applyTo(value)
    );

const readSent = pipe(
  get("send.mock.calls"),
  map(pipe(get("arguments"), first))
);

// The tags are what was asked
const giveBack = pipe(objOf("Tags"), (output) => Promise.resolve(output));

const readWith = ({ listTags }) =>
  pipe(
    {
      buildArn: get("Arn"),
      additionalParams: pick(["AccountId"]),
      endpoint: () => ({ listTags }),
    },
    createTagReader({ method: "listTags", ResourceArn: "Resource" }),
    applyTo({ Arn: "arn", AccountId: "1" }),
    get("Tags")
  );

const CONSUMER_TAGS = LISTS.live;

describe("the tags of the resources", () => {
  UNTAGS.forEach(testUntag);
  COMPARISONS.forEach(testCompare);

  it("reads the tags of a certificate authority", () =>
    pipe(
      { listTags },
      readAuthority,
      assertEqual([{ Key: "arn", Value: "arn" }])
    ));

  it("reads a certificate authority whose tags are refused", () =>
    pipe({ listTags: refuse }, readAuthority, assertEqual([])));

  it("compares a usage plan without stages", () =>
    pipe(
      { createSpecs: APIGatewaySpec, type: "UsagePlan" },
      findSpec,
      compareWith({ target: { name: "a" }, live: { name: "a" } }),
      get("hasDiff"),
      assertEqual(false)
    ));

  // CodeBuild replaces all the tags: the removed ones are not in the new ones
  it("sends all the tags of a CodeBuild project once", (t) =>
    pipe(
      { createSpecs: CodeBuildSpec, type: "Project" },
      assign({
        send: () => t.mock.fn(() => Promise.resolve(NOTHING)),
        spec: findSpec,
      }),
      tap(changeProject({ method: "tagResource", value: NEW_TAGS })),
      tap(changeProject({ method: "untagResource", value: REMOVED })),
      readSent,
      assertEqual([{ name: "project", tags: NEW_TAGS }])
    ));

  it("does not change the tags of an SSM activation", () =>
    pipe(
      { createSpecs: SSMSpec, type: "Activation" },
      findSpec,
      compareWith(LISTS),
      get("hasTagsDiff"),
      assertEqual(false)
    ));

  it("reads the tags with the other parameters", () =>
    pipe(
      { listTags: giveBack },
      readWith,
      assertEqual({ Resource: "arn", AccountId: "1" })
    ));

  it("reads a resource whose tags are refused", () =>
    pipe({ listTags: refuse }, readWith, assertEqual([])));

  it("reads the tags of a Kinesis consumer as an object", () =>
    pipe(
      {
        buildArn: get("ConsumerARN"),
        endpoint: () => ({
          listTagsForResource: () => Promise.resolve(CONSUMER_TAGS),
        }),
      },
      assignConsumerTags,
      applyTo({ ConsumerARN: "arn" }),
      get("Tags"),
      assertEqual({ kept: "1", old: "2" })
    ));
});
