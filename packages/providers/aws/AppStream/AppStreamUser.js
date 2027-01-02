import assert from "node:assert";
import {
  assign,
  defaultsDeep,
  eq,
  filter,
  find,
  flatMap,
  get,
  isEmpty,
  map,
  not,
  pick,
  pipe,
  tap,
  tryCatch,
  when,
} from "riocuru";
import { getField } from "@grucloud/core/ProviderCommon.js";

import { getByNameCore } from "@grucloud/core/Common.js";
import { updateByOperations } from "../updateFields.js";

const pickId = pipe(
  tap(({ UserName }) => {
    assert(UserName);
  }),
  pick(["UserName", "AuthenticationType"])
);

const isDisabled = eq(get("payload.Enabled"), false);

const decorate =
  ({ endpoint, config }) =>
  (live) =>
    pipe(
      tap((params) => {
        assert(endpoint);
      }),
      () => live,
      JSON.stringify,
      JSON.parse
      //omitIfEmpty(["instanceMetadataOptions", "logging.s3Logs", "logging"]),
    )();

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/AppStream.html
export const AppStreamUser = ({ cost }) => ({
  type: "User",
  cost: cost.free,
  package: "appstream",
  client: "AppStream",
  propertiesDefault: { Enabled: true, AuthenticationType: "USERPOOL" },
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
      get("UserName"),
      tap((id) => {
        assert(id);
      })
    ),
  omitProperties: ["Arn", "CreatedTime", "Status"],
  dependencies: {},
  ignoreErrorCodes: ["ResourceNotFoundException"],
  filterLive: ({ lives, providerConfig }) => pipe(assign({})),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/AppStream.html#describeUsers-property
  getById: {
    method: "describeUsers",
    pickId: () => ({ AuthenticationType: "USERPOOL" }),
    decorate: ({ live }) =>
      pipe(
        tap((params) => {
          assert(live.UserName);
        }),
        get("Users"),
        find(eq(get("UserName"), live.UserName))
      ),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/AppStream.html#describeUsers-property
  getList: {
    enhanceParams: () => () => ({ AuthenticationType: "USERPOOL" }),
    method: "describeUsers",
    getParam: "Users",
    decorate,
  },
  // getList: ({ endpoint }) =>
  //   pipe([
  //     //() => ["API", "SAML", "USERPOOL", "AWS_AD"],
  //     () => ["USERPOOL"],
  //     flatMap(
  //       tryCatch(
  //         pipe([
  //           (AuthenticationType) => ({
  //             AuthenticationType,
  //           }),
  //           endpoint().describeUsers,
  //           get("Users"),
  //           tap((params) => {
  //             assert(true);
  //           }),
  //         ]),
  //         // TODO throw if not  "ResourceNotFoundException" or "AccessDeniedException",
  //         (error) =>
  //           pipe([
  //             tap((params) => {
  //               assert(error);
  //             }),
  //             () => undefined,
  //           ])()
  //       )
  //     ),
  //     filter(not(isEmpty)),
  //   ]),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/AppStream.html#createUser-property
  create: {
    method: "createUser",
    pickCreated: ({ payload }) => pipe(() => payload),
  },
  update: updateByOperations({
    name: "AppStream user",
    operations: [
      {
        fields: ["Enabled"],
        isUsed: not(isDisabled),
        method: "enableUser",
        toParams: pipe(get("live"), pickId),
      },
      {
        fields: ["Enabled"],
        isUsed: isDisabled,
        method: "disableUser",
        toParams: pipe(get("live"), pickId),
      },
    ],
  }),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/AppStream.html#deleteUser-property
  destroy: {
    method: "deleteUser",
    pickId,
  },
  getByName: getByNameCore,

  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    dependencies: { iamRole, securityGroups, subnets },
    config,
  }) =>
    pipe(
      () => otherProps,
      when(
        () => iamRole,
        defaultsDeep({
          IamRoleArn: getField(iamRole, "Arn"),
        })
      ),
      when(
        () => securityGroups,
        defaultsDeep({
          VpcConfig: {
            SecurityGroupIds: pipe(
              () => securityGroups,
              map((sg) => getField(sg, "GroupId"))
            )(),
          },
        })
      ),
      when(
        () => subnets,
        defaultsDeep({
          VpcConfig: {
            SubnetIds: pipe(
              () => subnets,
              map((subnet) => getField(subnet, "SubnetId"))
            )(),
          },
        })
      )
    )(),
});
