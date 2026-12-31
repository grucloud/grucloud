import assert from "node:assert";
import {
  assign,
  defaultsDeep,
  get,
  includes,
  objOf,
  pipe,
  switchCase,
  tap,
  when,
  omit,
} from "riocuru";
import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";
import { replaceAccountAndRegion, buildTags } from "../AwsCommon.js";
import { replaceWithName } from "@grucloud/core/Common.js";
import { Tagger, assignTags } from "./ConfigServiceCommon.js";
const buildArn = () => get("arn");

const pickId = pipe(
  tap(({ name }) => {
    assert(name);
  }),
  ({ name }) => ({ ConfigurationRecorderName: name })
);

const decorate = ({ endpoint, config }) =>
  pipe(
    tap((params) => {
      assert(true);
    }),
    assignTags({ buildArn: buildArn(), endpoint })
  );

export const ConfigConfigurationRecorder = ({}) => ({
  type: "ConfigurationRecorder",
  package: "config-service",
  client: "ConfigService",
  findName: () => pipe(get("name")),
  findId: () => pipe(get("name")),
  ignoreErrorCodes: ["NoSuchConfigurationRecorderException"],
  propertiesDefault: {},
  omitProperties: [],
  inferName: () => get("name"),
  dependencies: {
    iamRole: {
      type: "Role",
      group: "IAM",
      dependencyId: ({ lives, config }) => pipe(get("roleARN")),
    },
  },
  filterLive: ({ lives, providerConfig }) =>
    pipe(
      assign({
        roleARN: pipe(
          get("roleARN"),
          switchCase(
            includes("AWSServiceRoleForConfig"),
            replaceAccountAndRegion({ lives, providerConfig }),
            replaceWithName({
              groupType: "IAM::Role",
              path: "id",
              providerConfig,
              lives,
            })
          )
        ),
      })
    ),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ConfigService.html#describeConfigurationRecorders-property
  getById: {
    method: "describeConfigurationRecorders",
    pickId: pipe(
      tap(({ name }) => {
        assert(name);
      }),
      ({ name }) => ({
        ConfigurationRecorderNames: [name],
      })
    ),
    getField: "ConfigurationRecorders",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ConfigService.html#describeConfigurationRecorders-property
  getList: {
    method: "describeConfigurationRecorders",
    getParam: "ConfigurationRecorders",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ConfigService.html#putConfigurationRecorder-property
  create: {
    method: "putConfigurationRecorder",
    filterPayload: ({ Tags, ...ConfigurationRecorder }) => ({
      ConfigurationRecorder,
      Tags,
    }),
    pickCreated: ({ payload }) => pipe(() => payload),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ConfigService.html#putConfigurationRecorder-property
  update: {
    method: "putConfigurationRecorder",
    filterParams: ({ payload, live }) =>
      pipe(() => payload, omit(["Tags"]), objOf("ConfigurationRecorder"))(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ConfigService.html#deleteConfigurationRecorder-property
  destroy: {
    method: "deleteConfigurationRecorder",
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
    dependencies: { iamRole },
    config,
  }) =>
    pipe(
      () => otherProps,
      defaultsDeep({
        Tags: buildTags({ name, config, namespace, UserTags: Tags }),
      }),
      when(() => iamRole, defaultsDeep({ roleARN: getField(iamRole, "Arn") }))
    )(),
});
