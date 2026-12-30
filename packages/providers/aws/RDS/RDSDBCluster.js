import assert from "node:assert";
import {
  assign,
  defaultsDeep,
  eq,
  first,
  get,
  isEmpty,
  map,
  omit,
  or,
  pick,
  pipe,
  pluck,
  tap,
  unless,
  when,
} from "riocuru";
import { omitIfEmpty } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";
import { getByNameCore } from "@grucloud/core/Common.js";
import { buildTags, createEndpoint } from "../AwsCommon.js";
import {
  Tagger,
  renameTagList,
  omitAllocatedStorage,
  findDependenciesSecret,
  omitUsernamePassword,
  omitAutoMinorVersionUpgrade,
  environmentVariables,
  assignManageMasterUserPassword,
} from "./RDSCommon.js";

import { replaceWithName } from "@grucloud/core/Common.js";

// The AWS Emulator returns the default values, AWS does not. They are not in propertiesDefault,
// which is sent to AWS: some engines refuse them.
const omitDefaults = pipe(
  when(eq(get("BacktrackWindow"), 0), omit(["BacktrackWindow"])),
  when(
    eq(get("GlobalWriteForwardingRequested"), false),
    omit(["GlobalWriteForwardingRequested"])
  ),
  when(eq(get("MonitoringInterval"), 0), omit(["MonitoringInterval"])),
  when(
    eq(get("ServerlessV2ScalingConfiguration.SecondsUntilAutoPause"), 300),
    assign({
      ServerlessV2ScalingConfiguration: pipe(
        get("ServerlessV2ScalingConfiguration"),
        omit(["SecondsUntilAutoPause"])
      ),
    })
  )
);

const ignoreErrorCodes = ["DBClusterNotFoundFault"];

const buildArn = () =>
  pipe(
    get("DBClusterArn"),
    tap((arn) => {
      assert(arn);
    })
  );

const decorate = () =>
  pipe(
    renameTagList,
    omitIfEmpty(["AssociatedRoles"]),
    omitAllocatedStorage,
    ({ ScalingConfigurationInfo, ...other }) => ({
      ...other,
      ScalingConfiguration: ScalingConfigurationInfo,
    }),
    assignManageMasterUserPassword,
    unless(
      pipe(get("DomainMemberships"), isEmpty),
      pipe(
        assign({
          Domain: pipe(get("DomainMemberships"), first, get("Domain")),
        })
      )
    )
  );

const pickId = pipe(
  pick(["DBClusterIdentifier"]),
  tap(({ DBClusterIdentifier }) => {
    assert(DBClusterIdentifier);
  })
);

export const RDSDBCluster = ({ compare }) => ({
  type: "DBCluster",
  package: "rds",
  client: "RDS",
  inferName: () => get("DBClusterIdentifier"),
  findName: () => get("DBClusterIdentifier"),
  findId: () => get("DBClusterIdentifier"),
  dependencies: {
    directory: {
      type: "Directory",
      group: "DirectoryService",
      dependencyId: ({ lives, config }) => pipe(get("Domain")),
    },
    dbClusterParameterGroup: {
      type: "DBClusterParameterGroup",
      group: "RDS",
      excludeDefaultDependencies: true,
      dependencyId: ({ lives, config }) =>
        pipe(
          get("DBClusterParameterGroup"),
          lives.getByName({
            providerName: config.providerName,
            type: "DBClusterParameterGroup",
            group: "RDS",
          }),
          get("id")
        ),
    },
    dbSubnetGroup: {
      type: "DBSubnetGroup",
      group: "RDS",
      excludeDefaultDependencies: true,
      dependencyId: ({ lives, config }) =>
        pipe(
          get("DBSubnetGroup"),
          lives.getByName({
            providerName: config.providerName,
            type: "DBSubnetGroup",
            group: "RDS",
          }),
          get("id")
        ),
    },
    globalCluster: {
      type: "GlobalCluster",
      group: "Neptune",
      dependencyId: ({ lives, config }) => get("GlobalClusterIdentifier"),
    },
    iamRoles: {
      type: "Role",
      group: "IAM",
      list: true,
      dependencyIds: ({ lives, config }) =>
        pipe(get("AssociatedRoles"), pluck("RoleArn")),
    },
    kmsKey: {
      type: "Key",
      group: "KMS",
      excludeDefaultDependencies: true,
      dependencyId: ({ lives, config }) => get("KmsKeyId"),
    },
    securityGroups: {
      type: "SecurityGroup",
      group: "EC2",
      list: true,
      excludeDefaultDependencies: true,
      dependencyIds: ({ lives, config }) =>
        pipe(get("VpcSecurityGroups"), pluck("VpcSecurityGroupId")),
    },
    secret: {
      type: "Secret",
      group: "SecretsManager",
      excludeDefaultDependencies: true,
      dependencyId: findDependenciesSecret({
        secretField: "username",
        rdsUsernameField: "MasterUsername",
      }),
    },
    monitoringRole: {
      type: "Role",
      group: "IAM",
      dependencyId: ({ lives, config }) => get("MonitoringRoleArn"),
    },
  },
  omitProperties: [
    "SubnetIds",
    "VpcSecurityGroupIds",
    "DBSubnetGroupName",
    "Capacity",
    "ScalingConfigurationInfo", //TODO
    "AvailabilityZones",
    "DBClusterParameterGroup",
    "DBSubnetGroup",
    "Status",
    "EarliestRestorableTime",
    "Endpoint",
    "CustomEndpoints",
    "LatestRestorableTime",
    "DBClusterOptionGroupMemberships",
    "BacktrackConsumedChangeRecords",
    "ReadReplicaIdentifiers",
    "DBClusterMembers",
    "VpcSecurityGroups",
    "HostedZoneId",
    "KmsKeyId",
    "DbClusterResourceId",
    "DBClusterArn",
    "AssociatedRoles",
    "ClusterCreateTime",
    "EnabledCloudwatchLogsExports", // TODO Check
    "ActivityStreamStatus",
    "DomainMemberships",
    "Domain",
    "EarliestBacktrackTime",
    "ReaderEndpoint",
    "ActivityStreamKmsKeyId",
    "PendingModifiedValues",
    "CertificateDetails",
    "CustomDataGroupPresent",
    "LocalWriteForwardingStatus",
    "ServerlessV2PlatformVersion",
    "InternetAccessGatewayEnabled",
    "ClusterScalabilityType",
    "DatabaseInsightsMode",
    "EngineLifecycleSupport",
    "StorageEncryptionType",
    "UpgradeRolloutOrder",
    "VPCNetworkingEnabled",
  ],
  propertiesDefault: {
    MultiAZ: false,
    Port: 5432,
    StorageEncrypted: true,
    CopyTagsToSnapshot: false,
    CrossAccountClone: false,
    NetworkType: "IPV4",
  },
  ignoreErrorCodes,
  compare: compare({
    filterAll: () =>
      omit([
        "MultiAZ",
        "IAMDatabaseAuthenticationEnabled",
        "HttpEndpointEnabled",
        "EnableHttpEndpoint",
        "DeletionProtection",
        "BackupRetentionPeriod",
        "MasterUsername",
        "MasterUserPassword",
      ]), //TODO kludge: updating HttpEndpointEnabled does not work
    filterLive: () => pipe(omitAutoMinorVersionUpgrade),
  }),
  filterLive: ({ lives, providerConfig }) =>
    pipe(
      omitAutoMinorVersionUpgrade,
      omitDefaults,
      when(
        get("AssociatedRoles"),
        assign({
          AssociatedRoles: pipe(
            get("AssociatedRoles"),
            map(
              pipe(
                get("RoleArn"),
                replaceWithName({
                  groupType: "IAM::Role",
                  path: "id",
                  providerConfig,
                  lives,
                })
              )
            )
          ),
        })
      )
    ),
  filterLiveExtra: () => pipe(omitUsernamePassword),
  environmentVariables,
  getById: {
    pickId,
    method: "describeDBClusters",
    getField: "DBClusters",
    decorate,
  },
  getList: {
    method: "describeDBClusters",
    getParam: "DBClusters",
    decorate,
  },
  create: {
    pickCreated: () => get("DBCluster"),
    method: "createDBCluster",
    isInstanceUp: pipe(eq(get("Status"), "available")),
    configIsUp: { retryCount: 40 * 12, retryDelay: 5e3 },
    postCreate: ({ resolvedDependencies: { secret }, config }) =>
      pipe(
        tap((params) => {
          assert(config);
        }),
        when(
          () => secret,
          pipe(
            tap(({ DBClusterIdentifier, Endpoint, Port }) => {
              assert(DBClusterIdentifier);
              assert(Endpoint);
              assert(Port);
              assert(secret.live.Name);
              assert(secret.live.SecretString);
            }),
            ({ DBClusterIdentifier, Endpoint, Port }) => ({
              SecretId: secret.live.Name,
              SecretString: JSON.stringify({
                ...secret.live.SecretString,
                DBClusterIdentifier,
                host: Endpoint,
                port: Port,
              }),
            }),
            pipe(
              config,
              createEndpoint({
                packageName: "secrets-manager",
                entryPoint: "SecretsManager",
              })
            )().putSecretValue
          )
        )
      ),
  },
  destroy: {
    pickId: pipe(pickId, defaultsDeep({ SkipFinalSnapshot: true })),
    method: "deleteDBCluster",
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
    dependencies: {
      directory,
      dbSubnetGroup,
      dbClusterParameterGroup,
      globalCluster,
      kmsKey,
      securityGroups,
      secret,
      monitoringRole,
    },
    config,
  }) =>
    pipe(
      () => otherProps,
      defaultsDeep({
        DBClusterIdentifier: name,
        Tags: buildTags({ config, namespace, name, UserTags: Tags }),
      }),
      // HttpEndpointEnabled is returned by listing but
      // EnableHttpEndpoint is used for creating.
      when(
        get("HttpEndpointEnabled"),
        defaultsDeep({ EnableHttpEndpoint: true })
      ),
      when(
        () => directory,
        assign({
          Domain: () => getField(directory, "DirectoryId"),
        })
      ),
      when(
        () => dbClusterParameterGroup,
        assign({
          DBClusterParameterGroup: () =>
            dbClusterParameterGroup.config.DBClusterParameterGroupName,
        })
      ),
      when(
        () => dbSubnetGroup,
        assign({
          DBSubnetGroupName: () => dbSubnetGroup.config.DBSubnetGroupName,
        })
      ),
      when(
        () => globalCluster,
        defaultsDeep({
          GlobalClusterIdentifier: getField(
            globalCluster,
            "GlobalClusterIdentifier"
          ),
        })
      ),
      when(() => kmsKey, defaultsDeep({ KmsKeyId: getField(kmsKey, "Arn") })),
      when(
        () => monitoringRole,
        defaultsDeep({
          MonitoringRoleArn: getField(monitoringRole, "Arn"),
        })
      ),
      when(
        () => secret,
        defaultsDeep({
          MasterUsername: getField(secret, "SecretString.username"),
          MasterUserPassword: getField(secret, "SecretString.password"),
        })
      ),
      when(
        () => securityGroups,
        defaultsDeep({
          VpcSecurityGroupIds: pipe(
            () => securityGroups,
            map((securityGroup) => getField(securityGroup, "GroupId"))
          )(),
        })
      )
    )(),
});
