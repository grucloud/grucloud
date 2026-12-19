import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, pick } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, isIn } = rubicoX;

import { getByNameCore } from "@grucloud/core/Common.js";
import { buildTags } from "../AwsCommon.js";

import { Tagger, assignTags, ignoreErrorCodes } from "./SageMakerCommon.js";

const buildArn = () =>
  pipe([
    get("HumanTaskUiArn"),
    tap((arn) => {
      assert(arn);
    }),
  ]);

const pickId = pipe([
  tap(({ HumanTaskUiName }) => {
    assert(HumanTaskUiName);
  }),
  pick(["HumanTaskUiName"]),
]);

const decorate = ({ endpoint, config }) =>
  pipe([
    tap((params) => {
      assert(endpoint);
    }),
    assignTags({ buildArn: buildArn(config), endpoint }),
  ]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SageMaker.html
export const SageMakerHumanTaskUi = () => ({
  type: "HumanTaskUi",
  package: "sagemaker",
  client: "SageMaker",
  propertiesDefault: {},
  omitProperties: [
    "HumanTaskUiArn",
    "CreationTime",
    "LastModifiedTime",
    "HumanTaskUiStatus",
    "UiTemplate.ContentSha256",
    "UiTemplate.Url",
  ],
  inferName: () =>
    pipe([
      get("HumanTaskUiName"),
      tap((Name) => {
        assert(Name);
      }),
    ]),
  findName: () =>
    pipe([
      get("HumanTaskUiName"),
      tap((name) => {
        assert(name);
      }),
    ]),
  findId: () =>
    pipe([
      get("HumanTaskUiName"),
      tap((id) => {
        assert(id);
      }),
    ]),
  ignoreErrorCodes,
  dependencies: {},
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SageMaker.html#describeHumanTaskUi-property
  getById: {
    method: "describeHumanTaskUi",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SageMaker.html#listHumanTaskUis-property
  getList: {
    method: "listHumanTaskUis",
    getParam: "HumanTaskUiSummaries",
    decorate: ({ getById }) => pipe([getById]),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SageMaker.html#createHumanTaskUi-property
  create: {
    method: "createHumanTaskUi",
    pickCreated: ({ payload }) => pipe([() => payload]),
    isInstanceUp: pipe([get("HumanTaskUiStatus"), isIn(["Active"])]),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SageMaker.html#deleteHumanTaskUi-property
  destroy: {
    method: "deleteHumanTaskUi",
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
        Tags: buildTags({ name, config, namespace, UserTags: Tags }),
      }),
    ])(),
});
