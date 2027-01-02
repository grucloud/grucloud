import assert from "node:assert";
import { defaultsDeep, get, pick, pipe, tap } from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";
import { buildTags } from "../AwsCommon.js";

import { Tagger, assignTags, ignoreErrorCodes } from "./FMSCommon.js";

const buildArn = () =>
  pipe(
    get("ProtocolsListArn"),
    tap((arn) => {
      assert(arn);
    })
  );

const pickId = pipe(
  tap(({ ListId }) => {
    assert(ListId);
  }),
  pick(["ListId"])
);

const decorate = ({ endpoint, config }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
    }),
    ({ ProtocolsList, ProtocolsListArn }) => ({
      ProtocolsListArn,
      ...ProtocolsList,
    }),
    assignTags({ buildArn: buildArn(), endpoint })
  );

const filterPayload = pipe(({ Tags, ...ProtocolsList }) => ({
  ProtocolsList,
  TagList: Tags,
}));

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/FMS.html
export const FMSProtocolsList = ({ cost }) => ({
  type: "ProtocolsList",
  cost: cost.free,
  package: "fms",
  client: "FMS",
  propertiesDefault: {},
  omitProperties: [
    "ListArn",
    "ListId",
    "ListUpdateToken",
    "CreateTime",
    "LastUpdateTime",
  ],
  inferName: () =>
    pipe(
      get("ListName"),
      tap((Name) => {
        assert(Name);
      })
    ),
  findName: () =>
    pipe(
      get("ListName"),
      tap((name) => {
        assert(name);
      })
    ),
  findId: () =>
    pipe(
      get("ListId"),
      tap((id) => {
        assert(id);
      })
    ),
  ignoreErrorCodes,
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/FMS.html#getProtocolsList-property
  getById: {
    method: "getProtocolsList",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/FMS.html#listProtocolsLists-property
  getList: {
    enhanceParams: () => () => ({ MaxResults: 100 }),
    method: "listProtocolsLists",
    getParam: "ProtocolsLists",
    decorate: get("getById"),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/FMS.html#putProtocolsList-property
  create: {
    filterPayload,
    method: "putProtocolsList",
    pickCreated: ({ payload }) => pipe(() => payload),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/FMS.html#putProtocolsList-property
  update: {
    method: "putProtocolsList",
    filterParams: ({ payload, diff, live }) =>
      pipe(
        () => payload,
        filterPayload,
        defaultsDeep({ ListUpdateToken: live.ListUpdateToken }),
        defaultsDeep(pickId(live))
      )(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/FMS.html#deleteProtocolsList-property
  destroy: {
    method: "deleteProtocolsList",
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
        Tags: buildTags({ name, config, namespace, UserTags: Tags }),
      })
    )(),
});
