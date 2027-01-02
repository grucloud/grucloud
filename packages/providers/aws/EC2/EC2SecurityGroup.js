import assert from "node:assert";
import {
  all,
  and,
  append,
  assign,
  sort,
  defaultsDeep,
  differenceWith,
  eq,
  evolve,
  filter,
  find,
  first,
  get,
  identity,
  isEmpty,
  last,
  map,
  not,
  omit,
  or,
  pick,
  pipe,
  prepend,
  replace,
  sortBy,
  sortKeys,
  switchCase,
  tap,
  unless,
  when,
  split,
  startsWith,
  isNotEmpty,
} from "riocuru";
import { getField } from "@grucloud/core/ProviderCommon.js";

import Logger from "@grucloud/core/logger.js";
const logger = Logger({ prefix: "EC2SecurityGroup" });

import { hasKeyInTags, findEksCluster } from "../AwsCommon.js";

import { omitIfEmpty } from "@grucloud/core/Common.js";
import {
  buildTags,
  revokeSecurityGroupIngress,
  destroyNetworkInterfaces,
  arnFromId,
} from "../AwsCommon.js";

import { addIcmpPorts } from "./EC2SecurityGroupRule.js";

import {
  tagResource,
  untagResource,
  findDefaultWithVpcDependency,
} from "./EC2Common.js";

const normalizeEksGroupName = replace(/^(eks-cluster-sg-.+)-\d+$/, "$1");

const findName =
  ({ lives, config }) =>
  (live) =>
    pipe(
      tap(() => {
        assert(lives);
        assert(live.GroupName);
      }),
      () => live,
      get("VpcId"),
      lives.getById({
        type: "Vpc",
        group: "EC2",
        providerName: config.providerName,
      }),

      get("name", live.VpcId),
      tap((vpcName) => {
        assert(vpcName);
      }),
      append("::"),
      append(normalizeEksGroupName(live.GroupName)),
      prepend("sg::")
    )();

const findId = () => get("GroupId");

const cannotBeDeleted = () =>
  pipe(
    or(
      eq(get("GroupName"), "default")
      //pipe([get("Tags"), find(eq(get("Key"), "aws:eks:cluster-name"))]),
    )
  );

const managedByOther = ({ lives, config }) =>
  or(
    pipe(get("Description"), startsWith("AWS created security group")), // Directory Service
    pipe(get("GroupName"), startsWith("cloudhsm-cluster-")), // CloudHSM
    pipe(get("GroupName"), startsWith("aws-cloud9-")), // Cloud9
    // WorkSpaces
    pipe(get("Description"), startsWith("Amazon WorkSpaces Security Group")),
    hasKeyInTags({
      key: "aws:eks:cluster-name",
    }),
    hasKeyInTags({
      key: "elbv2.k8s.aws/cluster",
    }),
    hasKeyInTags({
      key: "AWSServiceName",
    }),
    hasKeyInTags({
      key: "elasticbeanstalk:",
    }),
    cannotBeDeleted({ lives, config })
  );

const pickId = pipe(
  tap(({ GroupId }) => {
    assert(GroupId);
  }),
  pick(["GroupId"])
);

const assignArn = ({ config }) =>
  assign({
    Arn: pipe(
      get("GroupId"),
      prepend("security-group/"),
      arnFromId({ service: "ec2", config })
    ),
  });

const decorate = ({ config }) =>
  pipe(
    tap(({ IpPermissions }) => {
      assert(IpPermissions);
    }),
    evolve({
      IpPermissions: sort(
        (
          { FromPort: FromPortA = "-1", IpProtocol: IpProtocolA },
          { FromPort: FromPortB = "-1", IpProtocol: IpProtocolB }
        ) =>
          `${FromPortA}${IpProtocolA}`.localeCompare(
            `${FromPortB}${IpProtocolB}`
          )
      ),
    }),
    assignArn({ config })
  );

// const findNamespace = (param) =>
//   pipe([
//     () => [
//       findNamespaceInTagsOrEksCluster({
//         config,
//         key: "aws:eks:cluster-name",
//       })(param),
//       findNamespaceInTagsOrEksCluster({
//         config,
//         key: "elbv2.k8s.aws/cluster",
//       })(param),
//     ],
//     find(not(isEmpty)),
//     tap((namespace) => {
//       logger.debug(`findNamespace ${namespace}`);
//     }),
//   ])();

const extractGroupName = pipe(split("::"), last);

const revokePermissionDelete =
  ({ types, method, endpoint }) =>
  ({ target, live, liveIn }) =>
    pipe(
      tap((params) => {
        assert(types);
        assert(target);
        assert(live);
        assert(liveIn);
        assert(liveIn.GroupId);
        assert(method);
      }),
      () => target[types],
      differenceWith(
        (a, b) =>
          and(
            eq(a.FromPort, b.FromPort),
            eq(a.ToPort, b.ToPort),
            () => a.IpProtocol,
            () => b.IpProtocol
          )(),
        live[types]
      ),
      unless(
        isEmpty,
        pipe((IpPermissions) =>
          endpoint()[method]({
            GroupId: liveIn.GroupId,
            IpPermissions,
          })
        )
      )
    )();

const revokeIngressRules =
  ({ endpoint }) =>
  (live) =>
    pipe(
      tap(() => {
        logger.debug(`revokeIngressRules`);
      }),
      () => live,
      get("IpPermissions"),
      filter(pipe(get("UserIdGroupPairs"), isNotEmpty)),
      map(
        pipe(
          omit(["IpRanges", "Ipv6Ranges", "PrefixListIds"]),
          (ipPermission) => ({
            GroupId: live.GroupId,
            IpPermissions: [ipPermission],
          }),
          revokeSecurityGroupIngress({ endpoint })
        )
      )
    )();

const sortFields = sortKeys.deep();

// AWS and the user can give the rules in any order, and several rules can have the same port:
// the whole rule is the key. Its first fields are FromPort and IpProtocol.
const sortPermissions = sortBy(pipe(sortFields, JSON.stringify));

const getIpPermissions =
  ({ type, targetResources, lives, config }) =>
  ({ GroupName, VpcId }) =>
    pipe(
      tap(() => {
        assert(type);
        assert(targetResources);
        assert(lives);
        assert(GroupName);
        assert(VpcId);
        assert(config);
      }),
      () => targetResources,
      tap((params) => {
        assert(Array.isArray(targetResources));
      }),
      filter(
        and(
          eq(get("type"), type),
          eq(
            ({ dependencies }) =>
              pipe(
                dependencies,
                get("securityGroup.name"),
                split("::"),
                ([sg, vpcName]) =>
                  pipe(
                    () => vpcName,
                    lives.getByName({
                      type: "Vpc",
                      group: "EC2",
                      providerName: config.providerName,
                    }),
                    get("id")
                  )(),
                tap((vpcName) => {
                  assert(vpcName);
                })
              )(),
            VpcId
          ),
          eq(
            ({ dependencies }) =>
              pipe(
                dependencies,
                get("securityGroup.name"),
                split("::"),
                last
              )(),
            GroupName
          )
        )
      ),
      map(({ properties }) =>
        pipe(() => ({}), properties, addIcmpPorts, omit(["UserIdGroupPairs"]))()
      ),
      sortPermissions
    )();

const filterPermissions = pipe(
  map(
    pipe(
      omitIfEmpty(["PrefixListIds", "Ipv6Ranges", "IpRanges"]),
      omit(["UserIdGroupPairs"])
    )
  ),
  sortPermissions
);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html
export const EC2SecurityGroup = ({ compare, cost }) => ({
  type: "SecurityGroup",
  cost: cost.free,
  package: "ec2",
  client: "EC2",
  // AWS accepts it in another operation, or under another name
  keepProperties: ["IpPermissions", "IpPermissionsEgress"],
  propertiesDefault: {},
  inferName:
    ({ resourceName, properties, dependenciesSpec: { vpc } }) =>
    ({ GroupName }) =>
      pipe(
        tap((params) => {
          assert(vpc);
        }),
        () => resourceName,
        when(
          isEmpty,
          pipe(
            () => "sg::",
            when(() => vpc, append(`${vpc}::`)),
            append(
              switchCase(
                () => GroupName,
                () => GroupName,
                "default"
              )()
            )
          )
        )
      )(),
  findName,
  findId,
  findDefault: findDefaultWithVpcDependency,
  compare: compare({
    filterTarget: ({ lives, config, targetResources }) =>
      pipe(
        tap((params) => {
          assert(targetResources);
          assert(lives);
        }),
        assign({
          IpPermissions: getIpPermissions({
            type: "SecurityGroupRuleIngress",
            targetResources,
            lives,
            config,
          }),
          IpPermissionsEgress: getIpPermissions({
            type: "SecurityGroupRuleEgress",
            targetResources,
            lives,
            config,
          }),
        })
      ),
    filterLive: () =>
      pipe(
        assign({
          IpPermissions: pipe(get("IpPermissions"), filterPermissions),
          IpPermissionsEgress: pipe(
            get("IpPermissionsEgress"),
            filterPermissions,
            filter(
              pipe(
                not(eq(get("IpProtocol"), "-1"))
                // assign({
                //   IpRanges: pipe([
                //     get("IpRanges"),
                //     map(omit(["Description"])),
                //   ]),
                // }),
                // (rule) =>
                //   !isDeepEqual(rule, {
                //     FromPort: undefined,
                //     IpProtocol: "-1",
                //     IpRanges: [{ CidrIp: "0.0.0.0/0" }],
                //     ToPort: undefined,
                //   }),
              )
            )
          ),
        })
      ),
    filterAll: () => pipe(omit(["Arn", "VpcId", "OwnerId", "GroupId"])),
  }),
  filterLive: () => pick(["GroupName", "Description"]),
  dependencies: {
    vpc: {
      type: "Vpc",
      group: "EC2",
      parent: true,
      parentForName: true,
      dependencyId: ({ lives, config }) => get("VpcId"),
    },
    eksCluster: {
      type: "Cluster",
      group: "EKS",
      ignoreOnDestroy: true,
      dependencyId: ({ lives, config }) =>
        pipe(findEksCluster({ config, lives }), get("id")),
    },
  },
  addCode: ({ resource, lives }) =>
    pipe(
      () => resource,
      get("dependencies"),
      find(eq(get("type"), "Cluster")),
      get("ids"),
      first,
      unless(isEmpty, (id) =>
        pipe(
          () => lives,
          find(eq(get("id"), id)),
          get("name"),
          tap((name) => {
            assert(name, "cannot found cluster");
          }),
          (name) => `
                filterLives: ({ resources }) =>
                  pipe(
                    () => resources,
                    find(
                      pipe(
                        get("live.Tags"),
                        find(
                          and(
                            eq(get("Key"), "aws:eks:cluster-name"),
                            eq(get("Value"), "${name}")
                          )
                        )
                      )
                    )
                  )(),`
        )()
      )
    )(),
  ignoreErrorCodes: ["InvalidGroup.NotFound"],
  cannotBeDeleted,
  isDefault: cannotBeDeleted,
  managedByOther,
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#getSecurityGroup-property
  getById: {
    pickId: ({ GroupId }) => ({ GroupIds: [GroupId] }),
    method: "describeSecurityGroups",
    getField: "SecurityGroups",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#listSecurityGroups-property
  getList: {
    method: "describeSecurityGroups",
    getParam: "SecurityGroups",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#createSecurityGroup-property
  create: {
    method: "createSecurityGroup",
    pickCreated: ({ payload }) => pipe(identity),
  },
  update:
    ({ endpoint }) =>
    ({ diff }) =>
      pipe(
        () => diff,
        all({
          ingress: pipe(
            revokePermissionDelete({
              endpoint,
              types: "IpPermissions",
              method: "revokeSecurityGroupIngress",
            })
          ),
          egress: pipe(
            revokePermissionDelete({
              endpoint,
              types: "IpPermissionsEgress",
              method: "revokeSecurityGroupEgress",
            })
          ),
        })
      )(),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#deleteSecurityGroup-property
  destroy: {
    preDestroy: ({ endpoint }) =>
      tap(
        pipe(
          tap(revokeIngressRules({ endpoint })),
          ({ GroupId }) => ({
            Name: "group-id",
            Values: [GroupId],
          }),
          destroyNetworkInterfaces({ endpoint })
        )
      ),
    pickId,
    method: "deleteSecurityGroup",
  },
  getByName:
    ({ endpoint, getList }) =>
    ({ name, resolvedDependencies, config }) =>
      pipe(
        tap(() => {
          assert(config);
          assert(getList);
          assert(resolvedDependencies);
        }),
        all({
          groupName: pipe(() => name, extractGroupName),
          vpcId: pipe(
            () => resolvedDependencies,
            switchCase(
              get("vpc"),
              get("vpc.live.VpcId"),
              get("securityGroup"),
              get("securityGroup.live.VpcId"),
              () => {
                assert(false, "SecurityGroup getByName, dependency error");
              }
            )
          ),
        }),
        tap(({ vpcId, groupName }) => {
          assert(vpcId);
          assert(groupName);
        }),
        ({ groupName, vpcId }) => ({
          Filters: [
            {
              Name: "group-name",
              Values: [groupName],
            },
            {
              Name: "vpc-id",
              Values: [vpcId],
            },
          ],
        }),
        endpoint().describeSecurityGroups,
        get("SecurityGroups"),
        first,
        unless(isEmpty, decorate({ config })),
        tap((securityGroup) => {
          logger.debug(`getByName ${name}: ${JSON.stringify(securityGroup)}`);
        })
      )(),
  tagger: ({ config }) => ({
    tagResource,
    untagResource,
  }),
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    dependencies: { vpc },
    config,
  }) =>
    pipe(
      tap((params) => {
        assert(vpc);
      }),
      () => ({}),
      defaultsDeep(otherProps),
      defaultsDeep({
        GroupName: name,
        VpcId: getField(vpc, "VpcId"),
        TagSpecifications: [
          {
            ResourceType: "security-group",
            Tags: buildTags({ config, namespace, name, UserTags: Tags }),
          },
        ],
      })
    )(),
});
