import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, eq, pick, flatMap, map, tryCatch, assign } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, identity, filterOut, isEmpty } = rubicoX;

import { getByNameCore } from "@grucloud/core/Common.js";
import { buildTags, findNameInTagsOrId } from "../AwsCommon.js";

import { Tagger, assignTags } from "./RbinCommon.js";

const assignArn = ({ config }) =>
  pipe([
    assign({
      Arn: pipe([
        ({ Identifier }) =>
          `arn:${config.partition}:rbin:${
            config.region
          }:${config.accountId()}:rule/${Identifier}`,
      ]),
    }),
  ]);

const buildArn = () =>
  pipe([
    get("Arn"),
    tap((id) => {
      assert(id);
    }),
  ]);

const decorate = ({ endpoint, config }) =>
  pipe([
    tap((params) => {
      assert(endpoint);
    }),
    assignArn({ config }),
    assignTags({ buildArn: buildArn(config), endpoint }),
  ]);

const pickId = pipe([
  pick(["Identifier"]),
  tap(({ Identifier }) => {
    assert(Identifier);
  }),
]);

const findId = () =>
  pipe([
    get("Identifier"),
    tap((id) => {
      assert(id);
    }),
  ]);

export const RbinRule = ({}) => ({
  type: "Rule",
  package: "rbin",
  client: "Rbin",
  findName: findNameInTagsOrId({ findId }),
  findId,
  ignoreErrorCodes: ["ResourceNotFoundException"],
  omitProperties: ["Arn", "Identifier", "Status", "LockState", "LockEndTime"],
  propertiesDefault: {},
  dependencies: {},
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Rbin.html#getRule-property
  getById: {
    method: "getRule",
    pickId,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Rbin.html#listRules-property
  getList: ({ endpoint, config }) =>
    pipe([
      () => ["EBS_SNAPSHOT", "EC2_IMAGE"],
      flatMap(
        tryCatch(
          pipe([
            (ResourceType) => ({ ResourceType }),
            endpoint().listRules,
            get("Rules"),
            map(
              pipe([pickId, endpoint().getRule, decorate({ endpoint, config })])
            ),
          ]),
          (error) =>
            pipe([
              tap((params) => {
                assert(error);
              }),
              () => undefined,
            ])()
        )
      ),
      filterOut(isEmpty),
    ]),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Rbin.html#createRule-property
  create: {
    method: "createRule",
    pickCreated: ({ payload }) => pipe([identity]),
    isInstanceUp: pipe([eq(get("Status"), "available")]),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Rbin.html#updateRule-property
  update: {
    method: "updateRule",
    filterParams: ({ payload, live }) =>
      pipe([() => payload, defaultsDeep(pickId(live))])(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Rbin.html#deleteRule-property
  destroy: {
    method: "deleteRule",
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
    dependencies: {},
    config,
  }) =>
    pipe([
      () => otherProps,
      defaultsDeep({
        Tags: buildTags({
          name,
          config,
          namespace,
          UserTags: Tags,
        }),
      }),
    ])(),
});
