// What the S3 Storage Lens configurations and the conformance packs send to AWS, and whether
// GruCloud then finds what it asked for
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { NodeHttpHandler } from "@grucloud/node-http-handler";
import { configProviderDefault } from "@grucloud/core/Common.js";
import { loadJson } from "@grucloud/yaml";
import {
  assign,
  eq,
  find,
  first,
  get,
  isString,
  last,
  pipe,
  split,
  startsWith,
  tap,
  unless,
  when,
} from "riocuru";
import createConfig from "../Config/ConfigSpec.js";
import createS3Control from "../S3Control/S3ControlSpec.js";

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
  retryCount: 3,
  credentials: { accessKeyId: "key", secretAccessKey: "secret" },
};

const toTemplate = (rule) => ({
  Resources: {
    MyRule: {
      Type: "AWS::Config::ConfigRule",
      Properties: { ConfigRuleName: rule },
    },
  },
});

// CloudFormation adds the id of the pack to the name of the rule
const STACK = {
  name: "awsconfigconforms-my-pack-pack-id",
  live: { TemplateBody: toTemplate("my-rule-pack-id") },
};

const lives = {
  getById: () => () => undefined,
  getByType: () => () => [],
  getByName: () => (name) => pipe([STACK], find(eq(get("name"), name))),
};

// "PutConformancePack", or "PUT /path" with S3 Control
const toAction = ({ headers, method, path }) =>
  pipe(
    headers,
    get("x-amz-target", `${method} ${path}`),
    split(/\.(?=\w+$)/),
    last
  );

const isWrite = startsWith("P");

const toResponse = pipe(
  unless(isString, (answer = {}) => JSON.stringify(answer)),
  (body) => ({ response: { statusCode: 200, headers: {}, body } })
);

// The first element of states is what AWS answers after a write, and so on after each write
const mockAws = ({ t, states }) =>
  pipe(
    { states: [{}, ...states], writes: [] },
    tap((aws) =>
      t.mock.method(
        NodeHttpHandler.prototype,
        "handle",
        pipe(
          assign({ action: toAction }),
          tap(
            when(pipe(get("action"), isWrite), (request) => {
              aws.writes.push(request);
              aws.states.shift();
            })
          ),
          ({ action }) => aws.states[0][action],
          toResponse
        )
      )
    )
  );

const findSpec = ({ createSpecs, type }) =>
  pipe({}, createSpecs, find(eq(get("type"), type)));

const toPayload = ({ client, properties }) =>
  client.configDefault({
    name: "my-resource",
    namespace: "",
    properties,
    dependencies: {},
    config,
  });

const listFirst = ({ client }) => client.getList({ lives, config });

const getDiff = ({ spec, payload, live }) =>
  spec.compare({ ...spec, target: payload, live });

const checkSame = pipe(getDiff, (diff) =>
  assert.equal(diff.hasDataDiff, false, JSON.stringify(diff.liveDiff))
);

const readLive = assign({ live: pipe(listFirst, first) });

const createResource = ({ client, payload }) =>
  client.create({ name: "my-resource", payload, programOptions: {}, lives });

const updateResource = ({ spec, client, payload, live, ...context }) =>
  client.update({
    name: "my-resource",
    payload,
    live,
    lives,
    diff: getDiff({ spec, payload, live, ...context }),
    compare: spec.compare,
    programOptions: {},
  });

const deploy = pipe(
  assign({ aws: mockAws, spec: findSpec }),
  assign({ client: ({ spec }) => spec.Client({ spec, config }) }),
  assign({ payload: toPayload }),
  tap(createResource),
  readLive,
  tap(checkSame)
);

const change = pipe(
  assign({
    properties: ({ properties, changes }) => ({ ...properties, ...changes }),
  }),
  assign({ payload: toPayload }),
  tap(updateResource)
);

const toText = (body) => Buffer.from(body).toString();

const bodyOf = (index) => pipe(get(["aws", "writes", index, "body"]), toText);

const inputOf = (index) => pipe(bodyOf(index), JSON.parse);

const assertMatch = (expected) => (text) => assert.match(text, expected);

const LENS_PATH = "/v20180820/storagelens";

const toLensXml = ({ enabled, org = "" }) =>
  `<Id>my-lens</Id><AccountLevel><BucketLevel></BucketLevel></AccountLevel><IsEnabled>${enabled}</IsEnabled>${org}`;

const ORG = "<AwsOrg><Arn>arn:org</Arn></AwsOrg>";

const toLensState = (settings) => ({
  [`GET ${LENS_PATH}`]:
    "<ListStorageLensConfigurationResult><StorageLensConfiguration><Id>my-lens</Id><StorageLensArn>arn:lens</StorageLensArn><HomeRegion>us-east-1</HomeRegion><IsEnabled>true</IsEnabled></StorageLensConfiguration></ListStorageLensConfigurationResult>",
  [`GET ${LENS_PATH}/my-lens`]: `<StorageLensConfiguration>${toLensXml(
    settings
  )}<StorageLensArn>arn:lens</StorageLensArn></StorageLensConfiguration>`,
});

const toLens = (t) => ({
  t,
  createSpecs: createS3Control,
  type: "StorageLensConfiguration",
  properties: {
    ConfigId: "my-lens",
    AccountLevel: { BucketLevel: {} },
    IsEnabled: true,
  },
  states: [
    toLensState({ enabled: true, org: ORG }),
    toLensState({ enabled: false, org: ORG }),
  ],
});

const PACK = {
  ConformancePackName: "my-pack",
  ConformancePackArn: "arn:pack",
  ConformancePackId: "pack-id",
  ConformancePackInputParameters: [],
};

const toPackState = ({ state, prefix }) => ({
  DescribeConformancePacks: {
    ConformancePackDetails: [{ ...PACK, DeliveryS3KeyPrefix: prefix }],
  },
  DescribeConformancePackStatus: {
    ConformancePackStatusDetails: [
      { ConformancePackName: "my-pack", ConformancePackState: state },
    ],
  },
  ListTagsForResource: { Tags: [] },
});

const toPack = (t) => ({
  t,
  createSpecs: createConfig,
  type: "ConformancePack",
  properties: {
    ConformancePackName: "my-pack",
    TemplateBody: toTemplate("my-rule"),
  },
  states: [
    toPackState({ state: "CREATE_COMPLETE" }),
    toPackState({ state: "UPDATE_COMPLETE", prefix: "logs" }),
  ],
});

const toOrgState = ({ status, prefix }) => ({
  DescribeOrganizationConformancePacks: {
    OrganizationConformancePacks: [
      {
        OrganizationConformancePackName: "my-pack",
        OrganizationConformancePackArn: "arn:pack",
        DeliveryS3KeyPrefix: prefix,
      },
    ],
  },
  DescribeOrganizationConformancePackStatuses: {
    OrganizationConformancePackStatuses: [
      {
        OrganizationConformancePackName: "my-pack",
        Status: status,
        ErrorMessage: "no access",
      },
    ],
  },
  ListTagsForResource: { Tags: [] },
});

const toOrgPack = (t) => ({
  t,
  createSpecs: createConfig,
  type: "OrganizationConformancePack",
  properties: {
    OrganizationConformancePackName: "my-pack",
    TemplateBody: toTemplate("my-rule"),
  },
  states: [
    toOrgState({ status: "CREATE_SUCCESSFUL" }),
    toOrgState({ status: "UPDATE_SUCCESSFUL", prefix: "logs" }),
  ],
});

const checkTemplate = ({ index, rule }) =>
  tap(
    pipe(inputOf(index), get("TemplateBody"), (template) => {
      assert.equal(typeof template, "string");
      assert.deepEqual(loadJson(template), toTemplate(rule));
    })
  );

const checkWrites = (count) =>
  tap(({ aws }) => assert.equal(aws.writes.length, count));

const checkFailure =
  ({ toScenario, state, message }) =>
  (t) =>
    assert.rejects(
      () => pipe(t, toScenario, assign({ states: () => [state] }), deploy),
      { message }
    );

describe("Storage Lens configuration", () => {
  it(
    "nests the settings, and gives its name to the generated code",
    pipe(
      toLens,
      deploy,
      checkWrites(1),
      tap(({ aws, spec, live, properties }) => {
        assert.equal(aws.writes[0].action, `PUT ${LENS_PATH}/my-lens`);
        assert.equal(aws.writes[0].headers["x-amz-account-id"], ACCOUNT);
        assert.equal(spec.inferName({})(properties), "my-lens");
        assert(!spec.omitProperties.includes("ConfigId"));
        assert.equal(live.StorageLensArn, "arn:lens");
      }),
      bodyOf(0),
      assertMatch(
        /<StorageLensConfiguration><Id>my-lens<\/Id><AccountLevel>.*<IsEnabled>true</
      )
    )
  );

  it(
    "keeps the organization in an update",
    pipe(
      toLens,
      deploy,
      assign({ changes: () => ({ IsEnabled: false }) }),
      change,
      checkWrites(2),
      bodyOf(1),
      (body) => {
        assert.match(body, /<StorageLensConfiguration><Id>my-lens</);
        assert.match(body, /<IsEnabled>false</);
        assert(body.includes(ORG), body);
      }
    )
  );
});

[
  { name: "conformance pack", toScenario: toPack },
  { name: "organization conformance pack", toScenario: toOrgPack },
].forEach(({ name, toScenario }) =>
  describe(name, () => {
    it(
      "sends the template as a string",
      pipe(
        toScenario,
        deploy,
        checkWrites(1),
        checkTemplate({ index: 0, rule: "my-rule" }),
        assign({
          changes: () => ({
            DeliveryS3KeyPrefix: "logs",
            TemplateBody: toTemplate("new-rule"),
          }),
        }),
        change,
        checkWrites(2),
        checkTemplate({ index: 1, rule: "new-rule" }),
        inputOf(1),
        (input) => assert.equal(input.Tags, undefined)
      )
    );

    it(
      "takes its template from S3",
      pipe(
        toScenario,
        assign({
          properties: ({ properties: { TemplateBody, ...properties } }) => ({
            ...properties,
            TemplateS3Uri: "s3://my-bucket/pack.yaml",
          }),
        }),
        deploy,
        inputOf(0),
        (input) => {
          assert.equal(input.TemplateS3Uri, "s3://my-bucket/pack.yaml");
          assert.equal(input.TemplateBody, undefined);
        }
      )
    );
  })
);

describe("a conformance pack which fails", () => {
  it(
    "stops the creation",
    checkFailure({
      toScenario: toPack,
      state: toPackState({ state: "CREATE_FAILED" }),
      message: "FAILED",
    })
  );

  it(
    "stops the creation with the message of the organization",
    checkFailure({
      toScenario: toOrgPack,
      state: toOrgState({ status: "CREATE_FAILED" }),
      message: "no access",
    })
  );
});
