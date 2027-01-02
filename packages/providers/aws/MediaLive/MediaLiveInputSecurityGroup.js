import assert from "node:assert";
import { defaultsDeep, eq, get, identity, pick, pipe, tap } from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";
import { buildTagsObject } from "@grucloud/core/Common.js";

import { Tagger } from "./MediaLiveCommon.js";

const buildArn = () =>
  pipe(
    get("Arn"),
    tap((arn) => {
      assert(arn);
    })
  );

const pickId = pipe(
  tap(({ InputSecurityGroupId }) => {
    assert(InputSecurityGroupId);
  }),
  pick(["InputSecurityGroupId"])
);

const toInputSecurityGroupId = ({ Id, ...other }) => ({
  InputSecurityGroupId: Id,
  ...other,
});

const decorate = ({ endpoint, config }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
    }),
    toInputSecurityGroupId
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/MediaLive.html
export const MediaLiveInputSecurityGroup = ({ cost }) => ({
  type: "InputSecurityGroup",
  cost: cost.free,
  package: "medialive",
  client: "MediaLive",
  propertiesDefault: {},
  omitProperties: ["InputSecurityGroupId"],
  inferName: () =>
    pipe(
      () => "isg",
      tap((Name) => {
        assert(Name);
      })
    ),
  findName: () =>
    pipe(
      () => "isg",
      tap((name) => {
        assert(name);
      })
    ),
  findId: () =>
    pipe(
      get("InputSecurityGroupId"),
      tap((id) => {
        assert(id);
      })
    ),
  ignoreErrorCodes: ["NotFoundException"],
  dependencies: {},
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/MediaLive.html#describeInputSecurityGroup-property
  getById: {
    method: "describeInputSecurityGroup",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/MediaLive.html#listInputSecurityGroups-property
  getList: {
    method: "listInputSecurityGroups",
    getParam: "InputSecurityGroups",
    decorate: ({ getById }) => pipe(toInputSecurityGroupId, getById),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/MediaLive.html#createInputSecurityGroup-property
  create: {
    method: "createInputSecurityGroup",
    pickCreated: ({ payload }) =>
      pipe(get("SecurityGroup"), toInputSecurityGroupId),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/MediaLive.html#updateInputSecurityGroup-property
  update: {
    method: "updateInputSecurityGroup",
    filterParams: ({ payload, diff, live }) =>
      pipe(() => payload, defaultsDeep(pickId(live)))(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/MediaLive.html#deleteInputSecurityGroup-property
  destroy: {
    method: "deleteInputSecurityGroup",
    pickId,
    isInstanceDown: pipe(eq(get("State"), "DELETED")),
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
