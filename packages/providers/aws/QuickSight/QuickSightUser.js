import assert from "node:assert";
import { defaultsDeep, get, pick, pipe, tap, when } from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";
import { buildTags } from "../AwsCommon.js";
import { Tagger, assignTags } from "./QuickSightCommon.js";
import { userItems } from "./QuickSightCost.js";

const buildArn = () => get("Arn");

const pickId = pipe(
  tap(({ UserName }) => {
    assert(UserName);
  }),
  pick(["UserName", "Namespace", "AwsAccountId"]),
  defaultsDeep({ Namespace: "default" })
);

const decorate = ({ endpoint, config }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
    }),
    defaultsDeep({ AwsAccountId: config.accountId() }),
    assignTags({ buildArn: buildArn(), endpoint })
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/QuickSight.html
export const QuickSightUser = ({ cost }) => ({
  type: "User",
  cost: cost.costOf(userItems),
  package: "quicksight",
  client: "QuickSight",
  propertiesDefault: { Namespace: "default" },
  omitProperties: ["IamArn", "AwsAccountId"],
  inferName: () =>
    pipe(
      get("UserName"),
      tap((Name) => {
        assert(Name);
      })
    ),
  findName: () =>
    pipe(
      get("UserName"),
      tap((name) => {
        assert(name);
      })
    ),
  findId: () =>
    pipe(
      tap((params) => {
        assert(params);
      }),
      get("UserName"),
      tap((id) => {
        assert(id);
      })
    ),
  ignoreErrorCodes: ["ResourceNotFoundException"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/QuickSight.html#describeUser-property
  getById: {
    method: "describeUser",
    getField: "User",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/QuickSight.html#listUsers-property
  getList: {
    enhanceParams:
      ({ config }) =>
      () => ({ AwsAccountId: config.accountId(), Namespace: "default" }),
    method: "listUsers",
    getParam: "UserList",
    decorate,
  },
  dependencies: {
    iamRole: {
      type: "Role",
      group: "IAM",
      dependencyId: ({ lives, config }) => pipe(get("IamArn")),
    },
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/QuickSight.html#registerUser-property
  create: {
    method: "registerUser",
    pickCreated: ({ payload }) => pipe(get("User")),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/QuickSight.html#updateUser-property
  update: {
    method: "updateUser",
    filterParams: ({ payload, diff, live }) =>
      pipe(() => payload, defaultsDeep(pickId(live)))(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/QuickSight.html#deleteUser-property
  destroy: {
    method: "deleteUser",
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
      defaultsDeep({ AwsAccountId: config.accountId() }),
      when(
        () => iamRole,
        defaultsDeep({
          IamArn: getField(iamRole, "Arn"),
        })
      )
    )(),
});
