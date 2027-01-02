import assert from "node:assert";
import {
  and,
  append,
  applyTo,
  assign,
  defaultsDeep,
  eq,
  find,
  first,
  flatMap,
  get,
  isDeepEqual,
  isEmpty,
  isIn,
  lte,
  map,
  not,
  omit,
  or,
  pick,
  pipe,
  pluck,
  prepend,
  size,
  switchCase,
  tap,
  tryCatch,
  when,
  reject,
  endsWith,
  startsWith,
} from "riocuru";
import util from "node:util";
import { omitIfEmpty } from "@grucloud/core/Common.js";

import {
  compareAws,
  findFirstName,
  isAwsError,
  throwIfNotAwsError,
} from "../AwsCommon.js";
import { hasDependency } from "@grucloud/core/generatorUtils.js";

import Logger from "@grucloud/core/logger.js";
const logger = Logger({ prefix: "AwsSecGroupRule" });
import { tos } from "@grucloud/core/tos.js";
import { getField } from "@grucloud/core/ProviderCommon.js";
import { buildTags } from "../AwsCommon.js";
import { destroyAfterNetworkUsers } from "./EC2Common.js";

const omitPort = ({ port }) => when(eq(get(port), -1), omit([port]));

const securityGroupRulePickProperties = pipe(({ resource }) =>
  pipe(
    when(
      () => hasDependency({ type: "SecurityGroup", group: "EC2" })(resource),
      omit(["IpPermission.UserIdGroupPairs"])
    ),
    omit(["GroupId", "GroupName", "UserIdGroupPairs", "PrefixListIds"]),
    omitPort({ port: "FromPort" }),
    omitPort({ port: "ToPort" })
  )
);

const securityGroupRuleDependencies = {
  securityGroup: {
    type: "SecurityGroup",
    group: "EC2",
    parent: true,
    dependencyId: ({ lives, config }) => get("GroupId"),
  },
  securityGroupFrom: {
    type: "SecurityGroup",
    group: "EC2",
    list: true,
    dependencyIds:
      ({ lives, config }) =>
      (live) =>
        pipe(() => live, get("UserIdGroupPairs", []), pluck("GroupId"))(),
  },
  prefixLists: {
    type: "ManagedPrefixList",
    group: "EC2",
    list: true,
    dependencyIds: ({ lives, config }) =>
      pipe(get("PrefixListIds"), pluck("PrefixListId")),
  },
};

const protocolFromToPortToName = ({ IpProtocol, FromPort, ToPort }) =>
  switchCase(
    pipe(() => IpProtocol, isIn(["tcp", "udp"])),
    () =>
      pipe(
        ToPort,
        switchCase(eq(FromPort), "", prepend("-")),
        prepend(`${IpProtocol}-${FromPort}`)
      ),
    eq(() => IpProtocol, "-1"),
    "all",
    () => IpProtocol
  )();

const groupNameFromId = ({ GroupId, lives, config }) =>
  pipe(
    () => GroupId,
    lives.getById({
      providerName: config.providerName,
      type: "SecurityGroup",
      group: "EC2",
    }),
    get("name"),
    tap.if(not(Boolean), (name) => {
      logger.debug("Current SecurityGroups:");
      logger.debug(
        util.inspect(
          lives.getByType({
            providerName: config.providerName,
            type: "SecurityGroup",
            group: "EC2",
          })()
        )
      );
      assert(name, `cannot find ${GroupId}`);
    })
  )();

const ruleDefaultToName =
  ({ kind, lives, config }) =>
  ({ GroupId, ...IpPermission }) =>
    pipe(
      tap((params) => {
        assert(kind);
        assert(lives);
        assert(config);
      }),
      () => ({
        GroupId,
        lives,
        config,
      }),
      groupNameFromId,
      append("-rule-"),
      append(kind),
      append("-"),
      append(protocolFromToPortToName(IpPermission))
      // append(
      //   fromSecurityGroup({
      //     lives,
      //     config,
      //   })(IpPermission)
      // )
    )();

const addIcmpPorts = when(
  eq(get("IpProtocol"), "icmp"),
  defaultsDeep({ ToPort: -1, FromPort: -1 })
);

export { addIcmpPorts };

const inferNameSecurityGroupRule =
  ({ kind }) =>
  ({ dependenciesSpec: { securityGroup, securityGroupFrom } }) =>
  ({ ...IpPermission }) =>
    pipe(
      tap(() => {
        assert(securityGroup);
        assert(IpPermission);
        assert(kind);
      }),
      () => securityGroup,
      append("-rule-"),
      append(kind),
      append("-"),
      append(protocolFromToPortToName(IpPermission))
      //when(() => securityGroupFrom, append(`-from-${securityGroupFrom}`))
    )();

const findName =
  ({ kind }) =>
  ({ lives, config }) =>
  (live) =>
    pipe(
      tap(() => {
        //assert(live.IpPermission, `no IpPermission in ${tos(live)}`);
        assert(lives);
      }),
      //TODO
      () => live,
      findFirstName([
        /*findNameInTags({ findId })({ lives, kind, config }),*/
        ruleDefaultToName({ lives, kind, config }),
      ])
    )();

const isDefault =
  ({ IsEgress }) =>
  ({ lives, config }) =>
  (live) =>
    pipe(
      tap(() => {
        assert(live.GroupId);
        assert(lives.getById);
      }),
      () => live,
      or(
        // Elastic Beanstalk
        pipe(get("GroupName"), startsWith("awseb-")),
        // Directory Service
        pipe(
          get("GroupName"),
          and(
            startsWith("d-"),
            endsWith("_controllers")
          )
        ),
        pipe(get("GroupName"), startsWith("cloudhsm-cluster-")),
        and(
          pipe(
            get("UserIdGroupPairs"),
            and(
              lte(size, 1),
              pipe(first, or(isEmpty, eq(get("GroupId"), live.GroupId)))
            )
          ),
          or(
            () => IsEgress,
            and(
              pipe(
                get("GroupId"),
                lives.getById({
                  type: "SecurityGroup",
                  group: "EC2",
                  providerName: config.providerName,
                }),
                get("managedByOther")
              )
            )
          ),
          // Ingress
          pipe(pick(["IpProtocol", "FromPort", "ToPort"]), (IpPermission) =>
            isDeepEqual(IpPermission)({
              IpProtocol: "-1",
            })
          )
        )
      )
    )();

const managedByOther = isDefault;

const securityFromConfig = ({ securityGroupFrom }) =>
  pipe(
    when(
      () => securityGroupFrom,
      defaultsDeep({
        IpPermissions: pipe(
          () => securityGroupFrom,
          map((sg) => ({
            UserIdGroupPairs: [{ GroupId: getField(sg, "GroupId") }],
          }))
        )(),
      })
    )
  );

const configDefault = ({
  name,
  namespace,
  properties: { Tags, ...IpPermission },
  dependencies: { securityGroup, securityGroupFrom, prefixLists },
  config,
}) =>
  pipe(
    tap(() => {
      assert(securityGroup, "missing securityGroup dependency");
    }),
    () => IpPermission,
    addIcmpPorts,
    when(
      () => prefixLists,
      assign({
        PrefixListIds: pipe(
          () => prefixLists,
          map((pl) => ({ PrefixListId: getField(pl, "PrefixListId") }))
        ),
      })
    ),
    (IpPermissionWithPrefix) =>
      pipe(
        () => ({}),
        securityFromConfig({ securityGroupFrom }),
        defaultsDeep({
          GroupId: getField(securityGroup, "GroupId"),
          IpPermissions: [IpPermissionWithPrefix],
          TagSpecifications: [
            {
              ResourceType: "security-group-rule",
              Tags: buildTags({ config, namespace, UserTags: Tags }),
            },
          ],
        })
      )()
  )();

const findNamespace =
  ({ lives, config }) =>
  (live) =>
    pipe(
      () => live,
      get("GroupId"),
      lives.getById({
        type: "SecurityGroup",
        group: "EC2",
        providerName: config.providerName,
      }),
      get("namespace")
    )();

const securityGroupToRules = ({ IsEgress }) =>
  pipe(
    flatMap(({ GroupId, GroupName, IpPermissions, IpPermissionsEgress }) =>
      pipe(
        switchCase(
          () => IsEgress,
          () => IpPermissionsEgress,
          () => IpPermissions
        ),
        map(
          pipe(
            omitIfEmpty([
              "UserIdGroupPairs",
              "PrefixListIds",
              "IpRanges",
              "Ipv6Ranges",
            ]),
            (IpPermission) => ({ GroupId, GroupName, ...IpPermission })
          )
        )
      )()
    )
  );

//TODO add common describeSecurityGroupRules
const getList =
  ({ IsEgress = false }) =>
  ({ resources = [], lives, config } = {}) =>
    pipe(
      lives.getByType({
        type: "SecurityGroup",
        group: "EC2",
        providerName: config.providerName,
      }),
      pluck("live"),
      securityGroupToRules({ IsEgress }),
      tap((rules) => {
        assert(rules);
      })
    )();

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#describeSecurityGroupRules-property
const getByName =
  ({ endpoint, kind, IsEgress = false }) =>
  ({ name, lives, resolvedDependencies, config, ...otherProp }) =>
    pipe(
      tap(() => {
        logger.info(`getByName sgr ${kind} ${name}`);
        assert(endpoint);
        assert(config);
        assert(otherProp);
        assert(lives);
        assert(resolvedDependencies);
        assert(resolvedDependencies.securityGroup.live.GroupId);
      }),
      () => ({
        MaxResults: 1e3,
        Filters: [
          {
            Name: "group-id",
            Values: [resolvedDependencies.securityGroup.live.GroupId],
          },
        ],
      }),

      endpoint().describeSecurityGroups,
      get("SecurityGroups"),
      tap((SecurityGroups) => {
        logger.debug(`getByName ${name} ${tos({ SecurityGroups })}`);
      }),
      securityGroupToRules({ IsEgress }),

      //map(ruleDefaultToName({ kind, lives, config })),

      tap(
        pipe(
          map(ruleDefaultToName({ kind, lives, config })),
          tap((names) => {
            logger.debug(`getByName all names ${name}`);
            logger.debug(names.join("\n"));
          })
        )
      ),
      find(eq(ruleDefaultToName({ kind, lives, config }), name))
    )();

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#authorizeSecurityGroupIngress-property
// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#authorizeSecurityGroupEgress-property
const create =
  ({ kind, authorizeSecurityGroup }) =>
  ({ payload, name, namespace, dependencies, resolvedDependencies, lives }) =>
    tryCatch(
      pipe(
        tap(() => {
          logger.info(
            `create sg rule ${JSON.stringify({ kind, name, namespace })}`
          );
          logger.debug(`create sg rule: ${tos(payload)}`);
        }),
        () => payload,
        authorizeSecurityGroup(),
        tap.if(not(get("Return")), (result) =>
          Promise.reject(
            Error(
              `cannot create security group rule ${name}, ${util.inspect(
                result
              )}`
            )
          )
        ),
        tap(() =>
          dependencies().securityGroup.getLive({
            lives,
            resolvedDependencies,
          })
        ),
        tap((result) => {
          logger.info(`created sg rule ${kind}, ${name} ${tos({ result })}`);
        })
      ),
      throwIfNotAwsError("InvalidPermission.Duplicate")
    )();

const destroy =
  ({ kind, revokeSecurityGroup }) =>
  ({ name, live, lives, resource }) =>
    pipe(
      tap(() => {
        assert(live);
        assert(live);
        assert(lives);
        logger.info(`destroy sg rule ${kind} ${name}`);
      }),
      () => live,
      ({ GroupId, GroupName, ...IpPermission }) => ({
        GroupId,
        ...(IpPermission && {
          IpPermissions: [IpPermission],
        }),
      }),
      tap((params) => {
        logger.debug(
          `rule: ${kind} ${name}: ${JSON.stringify(params, null, 4)}`
        );
      }),
      tryCatch(revokeSecurityGroup(), (error, params) =>
        pipe(
          () => error,
          switchCase(
            isAwsError("InvalidGroup.NotFound"),
            undefined,
            pipe(
              tap(() => {
                logger.error(`destroy sg rule error ${tos({ error, params })}`);
              }),
              () => Error(error.message),
              reject
            )
          )
        )()
      ),
      tap(() => {
        logger.debug(`destroyed sg rule ${JSON.stringify({ kind, name })}`);
      })
    )();

const update =
  ({ kind, authorizeSecurityGroup, revokeSecurityGroup }) =>
  ({ payload, name, namespace, diff, live, lives }) =>
    pipe(
      tap(() => {
        logger.info(
          `update sg rule ${JSON.stringify({ kind, name, namespace })}`
        );
      }),
      () => ({ name, payload, namespace, live, lives }),
      tap(destroy({ kind, revokeSecurityGroup })),
      tap(create({ kind, authorizeSecurityGroup }))
    )();

export const EC2SecurityGroupRuleIngress = ({ spec, config, cost }) => ({
  type: "SecurityGroupRuleIngress",
  cost: cost.free,
  destroyAfter: destroyAfterNetworkUsers,
  package: "ec2",
  client: "EC2",
  findId: () =>
    pipe(
      ({ GroupId, ...IpPermission }) =>
        `ingress::${GroupId}::${JSON.stringify(IpPermission)}`
    ),
  findName: findName({ kind: "ingress" }),
  findNamespace,
  omitProperties: [],
  compare: compareSecurityGroupRule,
  filterLive: securityGroupRulePickProperties,
  dependencies: securityGroupRuleDependencies,
  inferName: inferNameSecurityGroupRule({ kind: "ingress" }),
  getByName: pipe(
    ({ endpoint, config }) => ({
      endpoint,
      kind: "ingress",
      IsEgress: false,
      config,
    }),
    getByName
  ),
  getList: pipe(
    ({ endpoint }) => ({ kind: "ingress", IsEgress: false }),
    getList
  ),
  create: pipe(
    ({ endpoint }) => ({
      kind: "ingress",
      authorizeSecurityGroup: () => endpoint().authorizeSecurityGroupIngress,
    }),
    create
  ),
  update: pipe(
    ({ endpoint }) => ({
      kind: "ingress",
      authorizeSecurityGroup: () => endpoint().authorizeSecurityGroupIngress,
      revokeSecurityGroup: () => endpoint().revokeSecurityGroupIngress,
    }),
    update
  ),
  destroy: pipe(
    ({ endpoint }) => ({
      kind: "ingress",
      revokeSecurityGroup: () => endpoint().revokeSecurityGroupIngress,
    }),
    destroy
  ),
  configDefault,
  managedByOther: managedByOther({ IsEgress: false }),
  isDefault: isDefault({ IsEgress: false }),
});

export const EC2SecurityGroupRuleEgress = ({ spec, config, cost }) => ({
  type: "SecurityGroupRuleEgress",
  cost: cost.free,
  destroyAfter: destroyAfterNetworkUsers,
  package: "ec2",
  client: "EC2",
  findNamespace,
  findId: () =>
    pipe(
      ({ GroupId, ...IpPermission }) =>
        `egress::${GroupId}::${JSON.stringify(IpPermission)}`
    ),
  omitProperties: [],
  findName: findName({ kind: "egress" }),
  compare: compareSecurityGroupRule,
  filterLive: securityGroupRulePickProperties,
  dependencies: securityGroupRuleDependencies,
  inferName: inferNameSecurityGroupRule({ kind: "egress" }),
  getByName: pipe(
    ({ endpoint, config }) => ({
      endpoint,
      kind: "egress",
      IsEgress: true,
      config,
    }),
    getByName
  ),
  getList: pipe(
    ({ endpoint }) => ({ kind: "egress", IsEgress: true }),
    getList
  ),
  create: pipe(
    ({ endpoint }) => ({
      kind: "egress",
      authorizeSecurityGroup: () => endpoint().authorizeSecurityGroupEgress,
    }),
    create
  ),
  update: pipe(
    ({ endpoint }) => ({
      kind: "egress",
      authorizeSecurityGroup: () => endpoint().authorizeSecurityGroupEgress,
      revokeSecurityGroup: () => endpoint().revokeSecurityGroupEgress,
    }),
    update
  ),
  destroy: pipe(
    ({ endpoint }) => ({
      kind: "egress",
      revokeSecurityGroup: () => endpoint().revokeSecurityGroupEgress,
    }),
    destroy
  ),
  configDefault,
  managedByOther: managedByOther({ IsEgress: true }),
  isDefault: isDefault({ IsEgress: true }),
});

const compareSecurityGroupRule = pipe(
  { getTargetTags: () => [], getLiveTags: () => [] },
  compareAws,
  applyTo({
    filterAll: () =>
      pipe(omit(["UserIdGroupPairs", "SecurityGroupRuleId", "GroupName"])),
    filterTarget: () =>
      pipe(({ GroupId, PrefixListIds, IpPermissions }) => ({
        GroupId,
        PrefixListIds,
        ...IpPermissions[0],
      })),
    filterLive: () => pipe(omit(["UserIdGroupPairs", "Tags"])),
  })
);
