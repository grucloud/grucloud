import assert from "node:assert";
import { getField } from "@grucloud/core/ProviderCommon.js";
import {
  assign,
  defaultsDeep,
  eq,
  get,
  map,
  not,
  pick,
  pipe,
  tap,
  when,
} from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";
import { buildTags } from "../AwsCommon.js";

import { pickModifiable } from "../updateFields.js";
import { Tagger, assignTags } from "./SageMakerCommon.js";

const GROUP_COGNITO = "CognitoIdentityServiceProvider";

const buildArn = () =>
  pipe(
    get("WorkforceArn"),
    tap((arn) => {
      assert(arn);
    })
  );

const pickId = pipe(
  tap(({ WorkforceName }) => {
    assert(WorkforceName);
  }),
  pick(["WorkforceName"])
);

const decorate = ({ endpoint, config }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
    }),
    assignTags({ buildArn: buildArn(config), endpoint })
  );

const getFields = ({ resources = [], field }) =>
  pipe(
    resources,
    map((resource) => getField(resource, field))
  );

// The people of a workforce sign in with a Cognito user pool, or with your OIDC provider.
// AWS only accepts one workforce for each region.
// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SageMaker.html
export const SageMakerWorkforce = ({ cost }) => ({
  type: "Workforce",
  cost: cost.free,
  package: "sagemaker",
  client: "SageMaker",
  propertiesDefault: {},
  // They come from the dependencies
  omitProperties: ["CognitoConfig", "WorkforceVpcConfig"],
  // Only sent to AWS, which never gives it back
  omitPropertiesDiff: ["OidcConfig.ClientSecret"],
  environmentVariables: [
    {
      path: "OidcConfig.ClientSecret",
      suffix: "OIDC_CLIENT_SECRET",
      rejectEnvironmentVariable: () => pipe(not(get("OidcConfig"))),
    },
  ],
  inferName: () =>
    pipe(
      get("WorkforceName"),
      tap((Name) => {
        assert(Name);
      })
    ),
  findName: () =>
    pipe(
      get("WorkforceName"),
      tap((name) => {
        assert(name);
      })
    ),
  findId: () =>
    pipe(
      get("WorkforceName"),
      tap((id) => {
        assert(id);
      })
    ),
  ignoreErrorCodes: ["ValidationException"],
  dependencies: {
    userPool: {
      type: "UserPool",
      group: GROUP_COGNITO,
      dependencyId: () => get("CognitoConfig.UserPool"),
    },
    userPoolClient: {
      type: "UserPoolClient",
      group: GROUP_COGNITO,
      dependencyId: () => get("CognitoConfig.ClientId"),
    },
    vpc: {
      type: "Vpc",
      group: "EC2",
      dependencyId: () => get("WorkforceVpcConfig.VpcId"),
    },
    subnets: {
      type: "Subnet",
      group: "EC2",
      list: true,
      dependencyIds: () => get("WorkforceVpcConfig.Subnets"),
    },
    securityGroups: {
      type: "SecurityGroup",
      group: "EC2",
      list: true,
      dependencyIds: () => get("WorkforceVpcConfig.SecurityGroupIds"),
    },
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SageMaker.html#describeWorkforce-property
  getById: {
    method: "describeWorkforce",
    getField: "Workforce",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SageMaker.html#listWorkforces-property
  getList: {
    method: "listWorkforces",
    getParam: "Workforces",
    decorate: get("getById"),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SageMaker.html#createWorkforce-property
  create: {
    method: "createWorkforce",
    pickCreated: ({ payload }) => pipe(() => payload),
    isInstanceUp: eq(get("Status"), "Active"),
    isInstanceError: eq(get("Status"), "Failed"),
    getErrorMessage: pipe(get("FailureReason", "Failed")),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SageMaker.html#updateWorkforce-property
  update: {
    method: "updateWorkforce",
    filterParams: ({ live, ...params }) =>
      pipe(
        params,
        pickModifiable({
          name: "SageMaker workforce",
          modifiable: ["IpAddressType", "OidcConfig", "SourceIpConfig"],
        }),
        assign({ WorkforceName: () => live.WorkforceName })
      ),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SageMaker.html#deleteWorkforce-property
  destroy: {
    method: "deleteWorkforce",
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
    dependencies: { userPool, userPoolClient, vpc, subnets, securityGroups },
    config,
  }) =>
    pipe(
      () => otherProps,
      when(
        () => userPool,
        tap(() => {
          assert(
            userPoolClient,
            "a SageMaker workforce with a userPool needs a userPoolClient"
          );
        })
      ),
      defaultsDeep({
        WorkforceName: name,
        Tags: buildTags({ name, config, namespace, UserTags: Tags }),
      }),
      when(
        () => userPool,
        defaultsDeep({
          CognitoConfig: {
            UserPool: getField(userPool, "Id"),
            ClientId: getField(userPoolClient, "ClientId"),
          },
        })
      ),
      when(
        () => vpc,
        defaultsDeep({
          WorkforceVpcConfig: {
            VpcId: getField(vpc, "VpcId"),
            Subnets: getFields({ resources: subnets, field: "SubnetId" }),
            SecurityGroupIds: getFields({
              resources: securityGroups,
              field: "GroupId",
            }),
          },
        })
      )
    )(),
});
