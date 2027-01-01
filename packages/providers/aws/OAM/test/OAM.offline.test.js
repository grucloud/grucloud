import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  all,
  applyTo,
  first,
  get,
  identity,
  pick,
  pipe,
  switchCase,
  tap,
} from "riocuru";

import { AwsClient } from "../../AwsClient.js";
import { OAMLink } from "../OAMLink.js";
import { OAMSink } from "../OAMSink.js";
import { OAMSinkPolicy } from "../OAMSinkPolicy.js";

const config = { region: "us-east-1" };

const SINK_ARN = "arn:aws:oam:us-east-1:123456789012:sink/sink-id";

const LINK_ARN = "arn:aws:oam:us-east-1:123456789012:link/link-id";

const SINK = { Arn: SINK_ARN, Id: "sink-id", Name: "my-sink" };

const LINK = {
  Arn: LINK_ARN,
  Id: "link-id",
  LabelTemplate: "$AccountName",
  ResourceTypes: ["AWS::CloudWatch::Metric"],
  SinkArn: SINK_ARN,
};

const POLICY = { Version: "2012-10-17", Statement: [] };

const SINK_POLICY = {
  SinkArn: SINK_ARN,
  SinkId: "sink-id",
  Policy: JSON.stringify(POLICY),
};

const TAGS = { Name: "my-name" };

const DEPENDENCIES = { sink: { resource: { name: "my-sink" }, live: SINK } };

const LIVES = { getByType: () => () => [{ name: "my-sink", live: SINK }] };

// Like AWS: only an ARN is accepted, and the tags are returned on demand
const getByArn = (live) =>
  pipe(
    tap(({ Identifier }) => {
      assert.equal(Identifier, live.Arn);
    }),
    switchCase(get("IncludeTags"), { ...live, Tags: TAGS }, live)
  );

const checkSink = tap(({ SinkIdentifier }) => {
  assert.equal(SinkIdentifier, SINK_ARN);
});

const ENDPOINT = {
  listSinks: () => ({ Items: [SINK] }),
  getSink: getByArn(SINK),
  createSink: () => SINK,
  listLinks: () => ({ Items: [LINK] }),
  getLink: getByArn(LINK),
  createLink: pipe(checkSink, () => LINK),
  getSinkPolicy: pipe(checkSink, () => SINK_POLICY),
  putSinkPolicy: pipe(
    checkSink,
    tap(({ Policy }) => {
      assert.deepEqual(JSON.parse(Policy), POLICY);
    }),
    () => ({})
  ),
};

const createClient = (spec) => AwsClient({ spec, config })(() => ENDPOINT);

const toContext = all({ spec: identity, client: createClient });

const list = pipe(
  toContext,
  ({ spec, client }) => ({
    client,
    params: { ...spec.getList, getById: client.getById(spec.getById) },
  }),
  ({ client, params }) => client.getList(params),
  applyTo({ lives: LIVES, config })
);

const listPolicies = pipe(
  toContext,
  ({ spec, client }) => spec.getList({ client, config }),
  applyTo({ lives: LIVES, config })
);

const toPayload = ({ spec, properties }) =>
  spec.configDefault({
    name: "my-name",
    properties,
    dependencies: DEPENDENCIES,
    config: {
      ...config,
      providerName: "aws",
      stage: "dev",
      projectName: "my-project",
    },
  });

const toCreate = pipe(
  get("spec"),
  toContext,
  ({ spec, client }) => ({
    client,
    params: { ...spec.create, getById: client.getById(spec.getById) },
  }),
  ({ client, params }) => client.create(params)
);

const create = pipe(
  all({ payload: toPayload, run: toCreate }),
  ({ payload, run }) => run({ name: "my-name", payload, lives: LIVES })
);

const PAYLOAD = { SinkIdentifier: SINK_ARN, Policy: POLICY };

// The live policy is the one that the listing returns
const toUpdate = pipe(
  all({ spec: identity, live: pipe(listPolicies, first) }),
  ({ spec, live }) => spec.update.filterParams({ payload: PAYLOAD, live })
);

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

const SINK_SPEC = OAMSink({});

const LINK_SPEC = OAMLink({});

const POLICY_SPEC = OAMSinkPolicy({});

describe("OAM", () => {
  it(
    "lists the sinks with their tags",
    pipe(() => SINK_SPEC, list, assertEqual([{ ...SINK, Tags: TAGS }]))
  );

  it(
    "creates a sink",
    pipe(
      () => ({ spec: SINK_SPEC, properties: { Name: "my-sink" } }),
      create,
      get("Arn"),
      assertEqual(SINK_ARN)
    )
  );

  it(
    "lists the links with their sink and their tags",
    pipe(
      () => LINK_SPEC,
      list,
      first,
      pick(["SinkIdentifier", "Tags"]),
      assertEqual({ SinkIdentifier: SINK_ARN, Tags: TAGS })
    )
  );

  it(
    "creates a link with the ARN of the sink",
    pipe(
      () => ({
        spec: LINK_SPEC,
        properties: { LabelTemplate: "$AccountName" },
      }),
      create,
      get("Arn"),
      assertEqual(LINK_ARN)
    )
  );

  it(
    "lists the policy of a sink",
    pipe(
      () => POLICY_SPEC,
      listPolicies,
      assertEqual([
        { SinkId: "sink-id", SinkIdentifier: SINK_ARN, Policy: POLICY },
      ])
    )
  );

  it(
    "creates the policy with the ARN of the sink",
    pipe(
      () => ({ spec: POLICY_SPEC, properties: { Policy: POLICY } }),
      create,
      get("SinkIdentifier"),
      assertEqual(SINK_ARN)
    )
  );

  it(
    "updates the policy with the ARN of the sink",
    pipe(
      () => POLICY_SPEC,
      toUpdate,
      assertEqual({ SinkIdentifier: SINK_ARN, Policy: JSON.stringify(POLICY) })
    )
  );
});
