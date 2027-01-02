import assert from "node:assert";
import { defaultsDeep, evolve, get, pick, pipe, tap, when } from "riocuru";

import { getByNameCore, omitIfEmpty } from "@grucloud/core/Common.js";
import { buildTagsObject } from "@grucloud/core/Common.js";

import { Tagger, assignTags } from "./MediaConnectCommon.js";
import { replaceAccountAndRegion } from "../AwsCommon.js";
import { flowItems } from "./MediaConnectCost.js";

const buildArn = () =>
  pipe(
    get("FlowArn"),
    tap((arn) => {
      assert(arn);
    })
  );

const pickId = pipe(
  tap(({ FlowArn }) => {
    assert(FlowArn);
  }),
  pick(["FlowArn"])
);

const decorate = ({ endpoint, config }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
    }),
    assignTags({ buildArn: buildArn(config), endpoint }),
    omitIfEmpty(["Entitlements", "MediaStreams"]),
    when(
      get("Source"),
      evolve({
        Source: ({ Transport, ...other }) => ({
          ...other,
          ...Transport,
        }),
      })
    )
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/MediaConnect.html
export const MediaConnectFlow = ({ cost }) => ({
  type: "Flow",
  cost: cost.costOf(flowItems),
  package: "mediaconnect",
  client: "MediaConnect",
  propertiesDefault: {},
  omitProperties: [
    "Status",
    "Source.SourceArn",
    "Outputs",
    //
    //
    "Sources",
  ],
  inferName: () =>
    pipe(
      get("Name"),
      tap((Name) => {
        assert(Name);
      })
    ),
  findName: () =>
    pipe(
      get("Name"),
      tap((name) => {
        assert(name);
      })
    ),
  findId: () =>
    pipe(
      get("FlowArn"),
      tap((id) => {
        assert(id);
      })
    ),
  ignoreErrorCodes: ["NotFoundException"],
  filterLive: ({ lives, providerConfig }) =>
    pipe(
      evolve({
        AvailabilityZone: replaceAccountAndRegion({ lives, providerConfig }),
      })
    ),
  dependencies: {},
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/MediaConnect.html#getFlow-property
  getById: {
    method: "describeFlow",
    getField: "Flow",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/MediaConnect.html#listFlows-property
  getList: {
    method: "listFlows",
    getParam: "Flows",
    decorate: get("getById"),
  },

  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/MediaConnect.html#createFlow-property
  create: {
    method: "createFlow",
    pickCreated: ({ payload }) => pipe(get("Flow")),
    // Status ACTIVE
    postCreate:
      ({ endpoint, payload, created }) =>
      (live) =>
        pipe(
          () => live,
          tap(({ FlowArn }) => {
            assert(FlowArn);
          }),
          ({ FlowArn }) => ({ ResourceArn: FlowArn, Tags: payload.Tags }),
          endpoint().tagResource
        )(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/MediaConnect.html#updateFlow-property
  update: {
    method: "updateFlow",
    filterParams: ({ payload, diff, live }) =>
      pipe(() => payload, defaultsDeep(pickId(live)))(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/MediaConnect.html#deleteFlow-property
  destroy: {
    method: "deleteFlow",
    pickId,
  },
  getByName: getByNameCore,
  tagger: pipe(
    ({ config }) => ({
      buildArn: buildArn({ config }),
    }),
    Tagger
  ),
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    dependencies: {},
    config,
  }) =>
    pipe(
      () => otherProps,
      defaultsDeep({
        Tags: buildTagsObject({ name, config, namespace, userTags: Tags }),
      })
    )(),
});
