import assert from "node:assert";
import {
  defaultsDeep,
  get,
  identity,
  not,
  pick,
  pipe,
  pluck,
  tap,
} from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";
import { buildTags } from "../AwsCommon.js";

import { Tagger, assignTags } from "./QuickSightCommon.js";

const buildArn = () =>
  pipe(
    get("Arn"),
    tap((arn) => {
      assert(arn);
    })
  );

const pickId = pipe(
  tap(({ DataSourceId, AwsAccountId }) => {
    assert(DataSourceId);
    assert(AwsAccountId);
  }),
  pick(["DataSourceId", "AwsAccountId"])
);

const decorate = ({ endpoint, config }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
    }),
    defaultsDeep({ AwsAccountId: config.accountId() }),
    assignTags({ buildArn: buildArn(config), endpoint })
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/QuickSight.html
export const QuickSightDataSource = ({ cost }) => ({
  type: "DataSource",
  cost: cost.free,
  package: "quicksight",
  client: "QuickSight",
  propertiesDefault: {},
  omitProperties: [
    "DataSourceId",
    "AwsAccountId",
    "AlternateDataSourceParameters",
    "CredentialStatus",
    "ErrorInfo",
  ],
  inferName: () =>
    pipe(
      get("Name"),
      tap((Name) => {
        assert(Name);
      })
    ),
  findName: () =>
    pipe(
      get("Name"),
      tap((name) => {
        assert(name);
      })
    ),
  findId: () =>
    pipe(
      get("DataSourceId"),
      tap((id) => {
        assert(id);
      })
    ),
  ignoreErrorCodes: ["ResourceNotFoundException"],
  dependencies: {
    // iamRole: {
    //   type: "Role",
    //   group: "IAM",
    //   dependsOnTypeOnly: true,
    //   dependencyId: ({ lives, config }) => pipe([get("IamRoleArn")]),
    // },
    // securityGroups: {
    //   type: "SecurityGroup",
    //   group: "EC2",
    //   list: true,
    //   dependencyIds: ({ lives, config }) =>
    //     get("VpcConnectionProperties.SecurityGroupIds"),
    // },
    // subnets: {
    //   type: "Subnet",
    //   group: "EC2",
    //   list: true,
    //   dependencyIds: ({ lives, config }) =>
    //     get("VpcConnectionProperties.VpcConnectionArn"),
    // },
    s3Buckets: {
      type: "Bucket",
      group: "S3",
      list: true,
      dependencyIds: ({ lives, config }) =>
        pipe(
          get("Credentials.CredentialPair.AlternateDataSourceParameters"),
          pluck("S3Parameters.ManifestFileLocation.Bucket")
        ),
    },
  },
  environmentVariables: [
    {
      path: "Credentials.CredentialPair.Username",
      suffix: "USERNAME",
      rejectEnvironmentVariable: () =>
        pipe(not(get("Credentials.CredentialPair"))),
    },
    {
      path: "Credentials.CredentialPair.Password",
      suffix: "PASSWORD",
      rejectEnvironmentVariable: () =>
        pipe(not(get("Credentials.CredentialPair"))),
    },
  ],

  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/QuickSight.html#describeDataSource-property
  getById: {
    method: "describeDataSource",
    getField: "DataSource",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/QuickSight.html#listDataSources-property
  getList: {
    enhanceParams:
      ({ config }) =>
      () => ({ AwsAccountId: config.accountId() }),
    method: "listDataSources",
    getParam: "DataSources",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/QuickSight.html#createDataSource-property
  create: {
    method: "createDataSource",
    pickCreated: ({ payload }) => pipe(identity),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/QuickSight.html#updateDataSource-property
  update: {
    method: "updateDataSource",
    filterParams: ({ payload, diff, live }) =>
      pipe(() => payload, defaultsDeep(pickId(live)))(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/QuickSight.html#deleteDataSource-property
  destroy: {
    method: "deleteDataSource",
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
        AwsAccountId: config.accountId(),
        Tags: buildTags({ name, config, namespace, UserTags: Tags }),
      })
    )(),
});
