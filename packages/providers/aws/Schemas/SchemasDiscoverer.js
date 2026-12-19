import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, pick } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, identity } = rubicoX;

import { getByNameCore } from "@grucloud/core/Common.js";
import { buildTagsObject } from "@grucloud/core/Common.js";

import { Tagger, ignoreErrorCodes } from "./SchemasCommon.js";
import { getField } from "@grucloud/core/ProviderCommon.js";

const buildArn = () =>
  pipe([
    get("DiscovererArn"),
    tap((arn) => {
      assert(arn);
    }),
  ]);

const pickId = pipe([
  tap(({ DiscovererId }) => {
    assert(DiscovererId);
  }),
  pick(["DiscovererId"]),
]);

const decorate = ({ endpoint, config }) =>
  pipe([
    tap((params) => {
      assert(endpoint);
    }),
  ]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Schemas.html
export const SchemasDiscoverer = () => ({
  type: "Discoverer",
  package: "schemas",
  client: "Schemas",
  propertiesDefault: {},
  omitProperties: ["DiscovererArn", "State", "DiscovererId", "SourceArn"],
  inferName:
    ({ dependenciesSpec: { eventBus } }) =>
    ({}) =>
      pipe([
        tap((params) => {
          assert(eventBus);
        }),
        () => `${eventBus}`,
      ])(),
  findName:
    ({ lives, config }) =>
    ({ SourceArn }) =>
      pipe([
        tap((params) => {
          assert(SourceArn);
        }),
        () => SourceArn,
        lives.getById({
          type: "EventBus",
          group: "CloudWatchEvents",
          providerName: config.providerName,
        }),
        get("name", SourceArn),
        tap((name) => {
          assert(name);
        }),
      ])(),
  findId: () =>
    pipe([
      get("DiscovererArn"),
      tap((id) => {
        assert(id);
      }),
    ]),
  ignoreErrorCodes,
  dependencies: {
    eventBus: {
      type: "EventBus",
      group: "CloudWatchEvents",
      parent: true,
      dependencyId: ({ lives, config }) =>
        pipe([
          get("SourceArn"),
          tap((SourceArn) => {
            assert(SourceArn);
          }),
        ]),
    },
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Schemas.html#describeDiscoverer-property
  getById: {
    method: "describeDiscoverer",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Schemas.html#listDiscoverers-property
  getList: {
    method: "listDiscoverers",
    getParam: "Discoverers",
    decorate: ({ getById }) => pipe([getById]),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Schemas.html#createDiscoverer-property
  create: {
    method: "createDiscoverer",
    pickCreated: ({ payload }) => pipe([identity]),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Schemas.html#updateDiscoverer-property
  update: {
    method: "updateDiscoverer",
    filterParams: ({ payload, diff, live }) => pipe([() => payload])(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Schemas.html#deleteDiscoverer-property
  destroy: {
    method: "deleteDiscoverer",
    pickId,
  },
  getByName: getByNameCore,
  tagger: ({ config }) =>
    Tagger({
      buildArn: buildArn({ config }),
    }),
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    dependencies: { eventBus },
    config,
  }) =>
    pipe([
      tap((params) => {
        assert(eventBus);
      }),
      () => otherProps,
      defaultsDeep({
        Tags: buildTagsObject({ name, config, namespace, userTags: Tags }),
        SourceArn: getField(eventBus, "Arn"),
      }),
    ])(),
});
