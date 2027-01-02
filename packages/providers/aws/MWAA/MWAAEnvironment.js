import assert from "node:assert";
import {
  defaultsDeep,
  evolve,
  filter,
  get,
  isIn,
  lt,
  map,
  objOf,
  pick,
  pipe,
  tap,
  when,
  replace,
} from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";
import { buildTagsObject } from "@grucloud/core/Common.js";
import { replaceAccountAndRegion } from "../AwsCommon.js";

import { Tagger } from "./MWAACommon.js";

const buildArn = () =>
  pipe(
    get("Arn"),
    tap((arn) => {
      assert(arn);
    })
  );

const pickId = pipe(
  tap(({ Name }) => {
    assert(Name);
  }),
  pick(["Name"])
);

const decorate = ({ endpoint, config }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
    })
  );

// What an environment has at least, and how many of them its price includes. The workers and the
// web servers added with the load are not known.
// https://aws.amazon.com/managed-workflows-for-apache-airflow/pricing
const COST_ITEMS = [
  { name: "environment", item: "Environment", count: () => 1, included: 0 },
  {
    name: "workers",
    item: "Worker",
    count: get("MinWorkers", 1),
    included: 1,
  },
  {
    name: "schedulers",
    item: "Scheduler",
    count: get("Schedulers", 2),
    included: 2,
  },
  {
    name: "web servers",
    item: "WebServer",
    count: get("MinWebservers", 2),
    included: 2,
  },
];

const costItems = ({ EnvironmentClass = "mw1.small", ...counts }) =>
  pipe(
    COST_ITEMS,
    map(({ name, item, count, included }) => ({
      name,
      hour: [item, EnvironmentClass],
      quantity: count(counts) - included,
      minimumSeconds: 1,
    })),
    filter(pipe(get("quantity"), lt(0)))
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/MWAA.html
export const MWAAEnvironment = ({ cost }) => ({
  type: "Environment",
  cost: cost.costOf(costItems),
  package: "mwaa",
  client: "MWAA",
  propertiesDefault: {},
  omitProperties: [
    "NetworkConfiguration",
    "ExecutionRoleArn",
    "LastUpdate",
    "KmsKey",
    "LoggingConfiguration.Scheduler.CloudWatchLogGroupArn",
    "WeeklyMaintenanceWindowStart",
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
      get("Arn"),
      tap((id) => {
        assert(id);
      })
    ),
  ignoreErrorCodes: ["ResourceNotFoundException"],
  dependencies: {
    iamRoleExecution: {
      type: "Role",
      group: "IAM",
      dependencyId: ({ lives, config }) => pipe(get("ExecutionRoleArn")),
    },
    iamRoleService: {
      type: "Role",
      group: "IAM",
      dependencyId: ({ lives, config }) => pipe(get("ServiceRoleArn")),
    },
    kmsKey: {
      type: "Key",
      group: "KMS",
      excludeDefaultDependencies: true,
      dependencyId: ({ lives, config }) => get("KmsKey"),
    },
    securityGroups: {
      type: "SecurityGroup",
      group: "EC2",
      list: true,
      dependencyIds: ({ lives, config }) =>
        pipe(get("NetworkConfiguration.SecurityGroupIds")),
    },
    subnets: {
      type: "Subnet",
      group: "EC2",
      list: true,
      dependencyIds: ({ lives, config }) =>
        pipe(get("NetworkConfiguration.SubnetIds")),
    },
    s3BucketSource: {
      type: "Bucket",
      group: "S3",
      dependencyId: ({ lives, config }) =>
        pipe(get("SourceBucketArn"), replace("arn:aws:s3:::", "")),
    },
  },
  filterLive: ({ lives, providerConfig }) =>
    pipe(
      evolve({
        ServiceRoleArn: replaceAccountAndRegion({
          providerConfig,
          lives,
        }),
      })
    ),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/MWAA.html#getEnvironment-property
  getById: {
    method: "getEnvironment",
    getField: "Environment",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/MWAA.html#listEnvironments-property
  getList: {
    method: "listEnvironments",
    getParam: "Environments",
    decorate: ({ getById }) => pipe(objOf("Name"), getById),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/MWAA.html#createEnvironment-property
  create: {
    method: "createEnvironment",
    pickCreated: ({ payload }) => pipe(() => payload),
    isInstanceUp: pipe(get("Status"), isIn(["AVAILABLE"])),
    isInstanceError: pipe(get("Status"), isIn(["CREATE_FAILED"])),
    configIsUp: { retryCount: 40 * 10, retryDelay: 5e3 },
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/MWAA.html#updateEnvironment-property
  update: {
    method: "updateEnvironment",
    filterParams: ({ payload, diff, live }) =>
      pipe(() => payload, defaultsDeep(pickId(live)))(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/MWAA.html#deleteEnvironment-property
  destroy: {
    method: "deleteEnvironment",
    pickId,
    isInstanceUp: pipe(get("Status"), isIn(["DELETED"])),
    shouldRetryOnExceptionMessages: [
      "Environments with CREATING status must complete previous operation before initiating a new operation",
      "Environments with DELETING status must complete previous operation before initiating a new operation",
    ],
    ignoreErrorMessages: ["Environments with DELETED status cannot be deleted"],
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
    dependencies: { iamRoleExecution, kmsKey, securityGroups, subnets },
    config,
  }) =>
    pipe(
      () => otherProps,
      defaultsDeep({
        Tags: buildTagsObject({ name, config, namespace, userTags: Tags }),
        ExecutionRoleArn: getField(iamRoleExecution, "Arn"),
        NetworkConfiguration: {
          SecurityGroupIds: pipe(
            () => securityGroups,
            map((securityGroup) => getField(securityGroup, "GroupId"))
          )(),
          SubnetIds: pipe(
            () => subnets,
            map((subnet) => getField(subnet, "SubnetId"))
          )(),
        },
      }),
      when(
        () => kmsKey,
        defaultsDeep({
          KmsKey: getField(kmsKey, "Arn"),
        })
      )
    )(),
});
