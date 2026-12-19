import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, pick } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { getByNameCore } from "@grucloud/core/Common.js";
import { buildTags } from "../AwsCommon.js";

import { Tagger, assignTags } from "./SageMakerCommon.js";
import { getField } from "@grucloud/core/ProviderCommon.js";

const buildArn = () =>
  pipe([
    get("EndpointConfigArn"),
    tap((arn) => {
      assert(arn);
    }),
  ]);

const pickId = pipe([
  tap(({ EndpointConfigName }) => {
    assert(EndpointConfigName);
  }),
  pick(["EndpointConfigName"]),
]);

const decorate = ({ endpoint, config }) =>
  pipe([
    tap((params) => {
      assert(endpoint);
    }),
    assignTags({ buildArn: buildArn(config), endpoint }),
  ]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SageMaker.html
export const SageMakerEndpointConfig = () => ({
  type: "EndpointConfig",
  package: "sagemaker",
  client: "SageMaker",
  propertiesDefault: {},
  omitProperties: [
    "EndpointConfigArn",
    "CreationTime",
    "LastModifiedTime",
    "KmsKeyId",
  ],
  inferName: () =>
    pipe([
      get("EndpointConfigName"),
      tap((Name) => {
        assert(Name);
      }),
    ]),
  findName: () =>
    pipe([
      get("EndpointConfigName"),
      tap((name) => {
        assert(name);
      }),
    ]),
  findId: () =>
    pipe([
      get("EndpointConfigName"),
      tap((id) => {
        assert(id);
      }),
    ]),
  ignoreErrorCodes: ["ValidationException"],
  dependencies: {
    kmsKey: {
      type: "Key",
      group: "KMS",
      excludeDefaultDependencies: true,
      dependencyId: ({ lives, config }) => get("KmsKeyId"),
    },
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SageMaker.html#describeEndpointConfig-property
  getById: {
    method: "describeEndpointConfig",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SageMaker.html#listEndpointConfigs-property
  getList: {
    method: "listEndpointConfigs",
    getParam: "EndpointConfigs",
    decorate: ({ getById }) => pipe([getById]),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SageMaker.html#createEndpointConfig-property
  create: {
    method: "createEndpointConfig",
    pickCreated: ({ payload }) => pipe([() => payload]),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SageMaker.html#updateEndpointConfig-property
  update: {
    method: "updateEndpointConfig",
    filterParams: ({ payload, diff, live }) => pipe([() => payload])(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SageMaker.html#deleteEndpointConfig-property
  destroy: {
    method: "deleteEndpointConfig",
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
    dependencies: { kmsKey },
    config,
  }) =>
    pipe([
      () => otherProps,
      defaultsDeep({
        Tags: buildTags({ name, config, namespace, UserTags: Tags }),
      }),
      when(
        () => kmsKey,
        defaultsDeep({
          KmsKeyId: getField(kmsKey, "Arn"),
        })
      ),
    ])(),
});
