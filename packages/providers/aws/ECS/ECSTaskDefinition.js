import assert from "node:assert";
import {
  assign,
  defaultsDeep,
  eq,
  filter,
  filterOut,
  find,
  first,
  flatten,
  get,
  groupBy,
  identity,
  includes,
  map,
  objOf,
  omit,
  pipe,
  pluck,
  some,
  switchCase,
  tap,
  unless,
  values,
  when,
} from "riocuru";

import { omitIfEmpty, replaceWithName } from "@grucloud/core/Common.js";
import {
  replaceRegion,
  replaceAccountAndRegion,
  replaceEnv,
} from "../AwsCommon.js";
import { getField } from "@grucloud/core/ProviderCommon.js";
import { Tagger, buildTagsEcs } from "./ECSCommon.js";

const buildArn = () =>
  pipe(
    get("taskDefinitionArn"),
    tap((arn) => {
      assert(arn);
    })
  );

const findId = () => get("taskDefinitionArn");

const pickId = pipe(
  tap(({ taskDefinitionArn }) => {
    assert(taskDefinitionArn);
  }),
  ({ taskDefinitionArn }) => ({
    taskDefinition: taskDefinitionArn,
  })
);

const decorate = () =>
  pipe(
    ({ taskDefinition, tags }) => ({ ...taskDefinition, tags }),
    omitIfEmpty(["placementConstraints", "volumes"]),
    unless(
      pipe(get("requiresCompatibilities"), includes("EC2")),
      omit(["requiresAttributes"])
    ),
    assign({
      containerDefinitions: pipe(
        get("containerDefinitions"),
        map(
          pipe(
            omitIfEmpty([
              "command",
              "dnsSearchDomains",
              "dnsServers",
              "dockerLabels",
              "dockerSecurityOptions",
              "entryPoint",
              "environment",
              "environmentFiles",
              "extraHosts",
              "links",
              "secrets",
              "systemControls",
              "ulimits",
              "mountPoints",
              "volumesFrom",
              "logConfiguration.secretOptions",
            ])
          )
        )
      ),
    })
  );

const ignoreErrorCodes = ["InvalidParameterException", "ClientException"];
const ignoreErrorMessages = ["The specified task definition does not exist."];

const findDependenciesInEnvironment =
  ({ type, group }) =>
  ({ lives, config }) =>
  (live) =>
    pipe(
      lives.getByType({
        type,
        group,
        providerName: config.providerName,
      }),
      find(({ id }) =>
        pipe(
          () => live,
          get("containerDefinitions"),
          pluck("environment"),
          flatten,
          pluck("value"),
          some(includes(id))
        )()
      )
    )();

const deregisterAndDeleteFamilyRevisions =
  ({ endpoint }) =>
  ({ family, taskDefinitionArn }) =>
    pipe(
      () => ({ familyPrefix: family, status: "ACTIVE" }),
      endpoint().listTaskDefinitions,
      get("taskDefinitionArns", []),
      filter(includes(`/${family}:`)),
      tap(
        map.series((arn) =>
          pipe(
            () => ({ taskDefinition: arn }),
            endpoint().deregisterTaskDefinition
          )()
        )
      ),
      filterOut(eq(identity, taskDefinitionArn)),
      map.series((arn) =>
        pipe(
          () => ({ taskDefinitions: [arn] }),
          endpoint().deleteTaskDefinitions
        )()
      )
    )();

export const ECSTaskDefinition = ({ compare }) => ({
  type: "TaskDefinition",
  package: "ecs",
  client: "ECS",
  inferName: () => pipe(get("family")),
  findName: () => (live) => pipe(() => live, get("family"))(),
  findId,
  ignoreErrorCodes,
  propertiesDefault: { requiresCompatibilities: ["EC2"] },
  dependencies: {
    taskRole: {
      type: "Role",
      group: "IAM",
      dependencyId: ({ lives, config }) => get("taskRoleArn"),
    },
    efsAccessPoints: {
      type: "AccessPoint",
      group: "EFS",
      list: true,
      dependencyIds: ({ lives, config }) =>
        pipe(
          get("volumes"),
          map(
            pipe(
              get("efsVolumeConfiguration.authorizationConfig.accessPointId")
            )
          )
        ),
    },
    efsFileSystems: {
      type: "FileSystem",
      group: "EFS",
      list: true,
      dependencyIds: ({ lives, config }) =>
        pipe(
          get("volumes"),
          map(pipe(get("efsVolumeConfiguration.fileSystemId")))
        ),
    },
    executionRole: {
      type: "Role",
      group: "IAM",
      dependencyId: ({ lives, config }) => get("executionRoleArn"),
    },
    secret: {
      type: "Secret",
      group: "SecretsManager",
      dependencyId: findDependenciesInEnvironment({
        type: "Secret",
        group: "SecretsManager",
      }),
    },
    rdsDbCluster: {
      type: "DBCluster",
      group: "RDS",
      dependencyId: findDependenciesInEnvironment({
        type: "DBCluster",
        group: "RDS",
      }),
    },
  },
  omitProperties: [
    "taskDefinitionArn",
    "taskRoleArn",
    "executionRoleArn",
    "revision",
    "status",
    "compatibilities",
    "registeredAt",
    "registeredBy",
    "compatibilities",
    "latest",
  ],
  compare: compare({}),
  filterLive: ({ lives, providerConfig }) =>
    pipe(
      omitIfEmpty(["volumes", "placementConstraints"]),
      assign({
        containerDefinitions: pipe(
          get("containerDefinitions"),
          map(
            pipe(
              when(
                get("image"),
                assign({
                  image: pipe(
                    get("image"),
                    replaceAccountAndRegion({ providerConfig })
                  ),
                })
              ),
              when(
                get("logConfiguration"),
                assign({
                  logConfiguration: pipe(
                    get("logConfiguration"),
                    when(
                      get("options"),
                      assign({
                        options: pipe(
                          get("options"),
                          when(
                            get("awslogs-region"),
                            assign({
                              ["awslogs-region"]: pipe(
                                get("awslogs-region"),
                                replaceRegion({ providerConfig })
                              ),
                            })
                          )
                        ),
                      })
                    )
                  ),
                })
              ),
              when(
                get("environment"),
                assign({
                  environment: pipe(
                    get("environment"),
                    map(
                      assign({
                        value: pipe(
                          get("value"),
                          replaceEnv({ lives, providerConfig })
                        ),
                      })
                    )
                  ),
                })
              )
            )
          )
        ),
      }),
      when(
        get("volumes"),
        assign({
          volumes: pipe(
            get("volumes"),
            map(
              pipe(
                when(
                  get("efsVolumeConfiguration"),
                  assign({
                    efsVolumeConfiguration: pipe(
                      get("efsVolumeConfiguration"),

                      assign({
                        fileSystemId: pipe(
                          get("fileSystemId"),
                          replaceWithName({
                            groupType: "EFS::FileSystem",
                            path: "live.FileSystemId",
                            pathLive: "live.FileSystemId",
                            providerConfig,
                            lives,
                          })
                        ),
                      }),
                      when(
                        get("authorizationConfig"),
                        assign({
                          authorizationConfig: pipe(
                            get("authorizationConfig"),
                            when(
                              get("accessPointId"),
                              assign({
                                accessPointId: pipe(
                                  get("accessPointId"),
                                  replaceWithName({
                                    groupType: "EFS::AccessPoint",
                                    path: "live.AccessPointId",
                                    pathLive: "live.AccessPointId",
                                    providerConfig,
                                    lives,
                                  })
                                ),
                              })
                            )
                          ),
                        })
                      )
                    ),
                  })
                )
              )
            )
          ),
        })
      )
    ),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ECS.html#describeTaskDefinition-property
  getById: {
    pickId: pipe(
      tap(({ taskDefinitionArn }) => {
        assert(taskDefinitionArn);
      }),
      ({ taskDefinitionArn }) => ({
        taskDefinition: taskDefinitionArn,
        include: ["TAGS"],
      })
    ),
    method: "describeTaskDefinition",
    ignoreErrorMessages,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ECS.html#listTaskDefinitions-property
  getList: {
    enhanceParams: () => () => ({ sort: "DESC", status: "ACTIVE" }),
    transformListPost: () =>
      pipe(
        groupBy("family"),
        map.entries(([family, resources]) => [family, first(resources)]),
        values
      ),
    method: "listTaskDefinitions",
    getParam: "taskDefinitionArns",
    decorate: ({ getById }) =>
      pipe(objOf("taskDefinitionArn"), getById),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ECS.html#registerTaskDefinition-property
  create: {
    method: "registerTaskDefinition",
    pickCreated: () =>
      pipe(
        get("taskDefinition"),
        tap((taskDefinition) => {
          assert(taskDefinition);
        })
      ),
    //TODO isInstanceUp
  },
  update:
    ({ endpoint, getById }) =>
    ({ payload, live, diff }) =>
      pipe(
        () => payload,
        endpoint().registerTaskDefinition,
        get("taskDefinition")
      )(),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ECS.html#deregisterTaskDefinition-property
  destroy: {
    pickId: pipe(
      tap((taskDefinitionArn) => {
        assert(taskDefinitionArn);
      }),
      ({ taskDefinitionArn }) => ({ taskDefinitions: [taskDefinitionArn] })
    ),
    preDestroy: ({ endpoint }) =>
      tap(
        switchCase(
          get("family"),
          deregisterAndDeleteFamilyRevisions({ endpoint }),
          pipe(pickId, endpoint().deregisterTaskDefinition)
        )
      ),
    method: "deleteTaskDefinitions",
    ignoreErrorMessages,
    isInstanceDown: pipe(
      tap(({ status }) => {
        assert(status);
      }),
      // TODO: status is stuck at 'DELETE_IN_PROGRESS' even when it is deleted
      () => true
    ),
  },
  getByName:
    ({ getList }) =>
    ({ name }) =>
      pipe(getList, find(eq(get("family"), name)))(),
  tagger: pipe(({ config }) =>
    ({
      buildArn: buildArn({ config }),
    }), Tagger),
  configDefault: ({
    name,
    namespace,
    properties: { tags, ...otherProps },
    dependencies: { taskRole, executionRole },
    config,
  }) =>
    pipe(
      () => otherProps,
      defaultsDeep({
        family: name,
        tags: buildTagsEcs({
          name,
          config,
          namespace,
          tags,
        }),
      }),
      when(
        () => executionRole,
        defaultsDeep({
          executionRoleArn: getField(executionRole, "Arn"),
        })
      ),
      when(
        () => taskRole,
        defaultsDeep({
          taskRoleArn: getField(taskRole, "Arn"),
        })
      )
    )(),
});
