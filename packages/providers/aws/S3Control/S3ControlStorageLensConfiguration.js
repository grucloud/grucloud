import assert from "node:assert";
import { all, defaultsDeep, eq, get, pick, pipe, tap } from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";
import { storageLensItems } from "./S3ControlCost.js";

// TODO listStorageLensConfigurations is KO: https://github.com/aws/aws-sdk/issues/259

// const {
//   Tagger,
//   //assignTags,
// } = require("./S3ControlCommon");

const toConfigId = pipe(
  tap(({ Id }) => {
    assert(Id);
  }),
  ({ Id, ...other }) => ({
    ConfigId: Id,
    ...other,
  })
);

const buildArn = () =>
  pipe(
    get("StorageLensArn"),
    tap((arn) => {
      assert(arn);
    })
  );

const pickId = pipe(
  tap(({ AccountId, ConfigId }) => {
    assert(AccountId);
    assert(ConfigId);
  }),
  pick(["AccountId", "ConfigId"])
);

// AWS wants the settings in StorageLensConfiguration, with the id repeated
const toInput = ({ AccountId, ConfigId, ...configuration }) => ({
  AccountId,
  ConfigId,
  StorageLensConfiguration: { Id: ConfigId, ...configuration },
});

const pickKept = pick(["AccountId", "ConfigId", "AwsOrg"]);

const isDefault = () => eq(get("ConfigId"), "default-account-dashboard");

const decorate = ({ endpoint, config }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
    }),
    toConfigId,
    defaultsDeep({ AccountId: config.accountId() })
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3Control.html
export const S3ControlStorageLensConfiguration = ({ cost }) => ({
  type: "StorageLensConfiguration",
  cost: cost.costOf(storageLensItems),
  package: "s3-control",
  client: "S3Control",
  propertiesDefault: {},
  omitProperties: ["AwsOrg", "AccountId", "StorageLensArn"],
  isDefault,
  cannotBeDeleted: isDefault,
  // AWS creates the default dashboard in each account
  ignoreResource: () => pipe(get("live"), isDefault()),
  inferName: () =>
    pipe(
      get("ConfigId"),
      tap((Name) => {
        assert(Name);
      })
    ),
  findName: () =>
    pipe(
      get("ConfigId"),
      tap((name) => {
        assert(name);
      })
    ),
  findId: () =>
    pipe(
      get("StorageLensArn"),
      tap((id) => {
        assert(id);
      })
    ),
  ignoreErrorCodes: ["NotFound", "NoSuchConfiguration"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3Control.html#getStorageLensConfiguration-property
  getById: {
    method: "getStorageLensConfiguration",
    getField: "StorageLensConfiguration",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3Control.html#listStorageLensConfigurations-property
  getList: {
    enhanceParams: ({ config }) => all({ AccountId: () => config.accountId() }),
    method: "listStorageLensConfigurations",
    getParam: "StorageLensConfigurationList",
    decorate: ({ getById, config }) =>
      pipe(
        tap((arn) => {
          assert(arn);
        }),
        toConfigId,
        defaultsDeep({ AccountId: config.accountId() }),
        getById
      ),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3Control.html#putStorageLensConfiguration-property
  create: {
    method: "putStorageLensConfiguration",
    filterPayload: toInput,
    pickCreated: ({ payload }) => pipe(() => payload),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3Control.html#putStorageLensConfiguration-property
  update: {
    method: "putStorageLensConfiguration",
    // The update replaces everything: without AwsOrg, the dashboard would leave the organization
    filterParams: ({ payload, live }) =>
      pipe(payload, defaultsDeep(pickKept(live)), toInput),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/S3Control.html#deleteStorageLensConfiguration-property
  destroy: {
    method: "deleteStorageLensConfiguration",
    pickId,
  },
  getByName: getByNameCore,
  //   tagger: ({ config }) =>
  //     Tagger({
  //       buildArn: buildArn({ config }),
  //     }),
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    dependencies: {},
    config,
  }) =>
    pipe(() => otherProps, defaultsDeep({ AccountId: config.accountId() }))(),
});
