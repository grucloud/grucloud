import assert from "node:assert";
import {
  append,
  assign,
  find,
  get,
  identity,
  isIn,
  pick,
  pipe,
  tap,
  slice,
  defaultsDeep,
  applyTo,
} from "riocuru";
import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";

import { buildTags, compareAws } from "../AwsCommon.js";

const buildArn = () => get("ActivationId");

const pickId = pipe(
  pick(["ActivationId"]),
  tap(({ ActivationId }) => {
    assert(ActivationId);
  })
);

const decorate = ({ endpoint }) =>
  pipe(
    tap((params) => {
      assert(true);
    })
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SSM.html
export const SSMActivation = ({ cost }) => ({
  type: "Activation",
  cost: cost.free,
  package: "ssm",
  client: "SSM",
  findName: () => get("Description"),
  findId: () =>
    pipe(
      get("ActivationId"),
      tap((id) => {
        assert(id);
      })
    ),
  inferName: () => get("Description"),
  propertiesDefault: { RegistrationLimit: 1 },
  omitProperties: ["IamRole", "ExpirationDate"],
  // AWS does not change the tags of an existing activation
  compare: pipe(
    { getTargetTags: () => [], getLiveTags: () => [] },
    compareAws,
    applyTo({})
  ),
  ignoreErrorCodes: ["InvalidActivation"],
  dependencies: {
    iamRole: {
      type: "Role",
      group: "IAM",
      dependencyId:
        ({ lives, config }) =>
        ({ IamRole }) =>
          pipe(
            get("IamRole"),
            lives.getByType({
              type: "Role",
              group: "IAM",
              providerName: config.providerName,
            }),
            find(pipe(get("live.RoleName"), isIn(IamRole)))
          )(),
    },
  },
  getById: {
    pickId: pipe(({ ActivationId }) => ({
      Filters: [{ FilterKey: "ActivationIds", FilterValues: [ActivationId] }],
    })),
    method: "describeActivations",
    getField: "ActivationList",
    decorate,
  },
  getList: {
    method: "describeActivations",
    getParam: "ActivationList",
    decorate,
  },
  create: {
    method: "createActivation",
    pickCreated: ({ payload }) => identity,
    shouldRetryOnExceptionMessages: ["Nonexistent role", "Not existing role"],
  },
  destroy: { method: "deleteActivation", pickId },
  getByName: getByNameCore,
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    dependencies: { iamRole },
    config,
  }) =>
    pipe(
      tap((params) => {
        assert(iamRole);
      }),
      () => otherProps,
      defaultsDeep({
        Tags: buildTags({ name, config, namespace, UserTags: Tags }),
      }),
      assign({
        IamRole: pipe(
          () => getField(iamRole, "Path"),
          slice(1),
          append(getField(iamRole, "RoleName"))
        ),
      })
    )(),
});
