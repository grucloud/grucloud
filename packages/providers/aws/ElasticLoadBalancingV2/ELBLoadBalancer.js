import assert from "node:assert";
import {
  all,
  assign,
  defaultsDeep,
  eq,
  first,
  get,
  isEmpty,
  map,
  or,
  pick,
  pipe,
  pluck,
  tap,
  toLowerCase,
  unless,
  when,
} from "riocuru";

import { getField } from "@grucloud/core/ProviderCommon.js";
import { buildTags, hasKeyInTags } from "../AwsCommon.js";

import { sortFields, updateByOperations } from "../updateFields.js";
import { tagResource, untagResource } from "./ELBCommon.js";

import Logger from "@grucloud/core/logger.js";
const logger = Logger({
  prefix: "LoadBalancer",
});

const pickId = pipe(
  tap(({ LoadBalancerArn }) => {
    assert(LoadBalancerArn);
  }),
  pick(["LoadBalancerArn"])
);

const toParams = (fields) =>
  pipe(
    all({
      fields: pipe(get("payload"), pick(fields)),
      id: pipe(get("live"), pickId),
    }),
    ({ fields, id }) => ({ ...fields, ...id })
  );

const sortIds = sortFields(["Subnets", "SecurityGroups"]);

const assignTags = ({ endpoint }) =>
  unless(
    isEmpty,
    assign({
      Tags: pipe(
        ({ LoadBalancerArn }) => ({ ResourceArns: [LoadBalancerArn] }),
        endpoint().describeTags,
        get("TagDescriptions"),
        first,
        get("Tags")
      ),
    })
  );

const toName = ({ LoadBalancerName, ...other }) => ({
  Name: LoadBalancerName,
  ...other,
});

const decorate = ({ endpoint }) =>
  pipe(
    toName,
    assignTags({ endpoint }),
    assign({
      DNSName: pipe(get("DNSName", ""), toLowerCase),
      Subnets: pipe(get("AvailabilityZones"), pluck("SubnetId")),
    })
  );

const managedByOther = () =>
  or(
    hasKeyInTags({
      key: "elbv2.k8s.aws/cluster",
    }),
    hasKeyInTags({
      key: "elasticbeanstalk:environment-id",
    })
  );

const ignoreErrorCodes = [
  "LoadBalancerNotFound",
  "LoadBalancerNotFoundException",
];

// const findNamespace = findNamespaceInTagsOrEksCluster({
//   config,
//   key: "elbv2.k8s.aws/cluster",
// });

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ELBv2.html
export const ElasticLoadBalancingV2LoadBalancer = ({ compare, cost }) => ({
  type: "LoadBalancer",
  cost: cost.costOf(({ Type = "application" }) => [
    { name: "load balancer", hour: ["LoadBalancer", Type] },
  ]),
  package: "elastic-load-balancing-v2",
  client: "ElasticLoadBalancingV2",
  // AWS accepts it in another operation, or under another name
  keepProperties: ["EnforceSecurityGroupInboundRulesOnPrivateLinkTraffic"],
  propertiesDefault: {},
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
      get("LoadBalancerArn"),
      tap((id) => {
        assert(id);
      })
    ),
  ignoreErrorCodes,
  managedByOther,
  dependencies: {
    subnets: {
      type: "Subnet",
      group: "EC2",
      list: true,
      dependencyIds: ({ lives, config }) =>
        pipe(get("AvailabilityZones"), pluck("SubnetId")),
    },
    securityGroups: {
      type: "SecurityGroup",
      group: "EC2",
      list: true,
      dependencyIds: ({ lives, config }) => get("SecurityGroups"),
    },
  },
  compare: compare({ filterAll: () => sortIds }),
  omitProperties: ["DNSName", "LoadBalancerName", "AvailabilityZones"],
  filterLive: () => pick(["Name", "Scheme", "Type", "IpAddressType"]),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ELBv2.html#getLoadBalancer-property
  getById: {
    pickId: pipe(
      tap(({ Name }) => {
        assert(Name);
      }),
      ({ Name }) => ({ Names: [Name] })
    ),
    method: "describeLoadBalancers",
    getField: "LoadBalancers",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ELBv2.html#listLoadBalancers-property
  getList: {
    method: "describeLoadBalancers",
    getParam: "LoadBalancers",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ELBv2.html#createLoadBalancer-property
  create: {
    method: "createLoadBalancer",
    isInstanceUp: pipe(
      get("State"),
      tap((State) => {
        logger.info(`createLoadBalancer state: ${State?.Code}`);
      }),
      eq(get("Code"), "active")
    ),
    isInstanceError: eq(get("State.Code"), "failed"),
    getErrorMessage: get("State.Reason", "failed"),
    pickCreated: ({ payload }) => pipe(() => payload),
    config: { retryCount: 60 * 10, retryDelay: 10e3 },
  },
  update: updateByOperations({
    name: "load balancer",
    isInstanceUp: eq(get("State.Code"), "active"),
    operations: [
      // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ELBv2.html#setSecurityGroups-property
      {
        fields: ["SecurityGroups"],
        method: "setSecurityGroups",
        toParams: toParams(["SecurityGroups"]),
      },
      // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ELBv2.html#setSubnets-property
      {
        fields: ["Subnets"],
        method: "setSubnets",
        toParams: toParams(["Subnets"]),
      },
      // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ELBv2.html#setIpAddressType-property
      {
        fields: ["IpAddressType"],
        method: "setIpAddressType",
        toParams: toParams(["IpAddressType"]),
      },
    ],
  }),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ELBv2.html#deleteLoadBalancer-property
  destroy: {
    pickId,
    method: "deleteLoadBalancer",
  },
  getByName: ({ getById }) => pipe(({ name }) => ({ Name: name }), getById({})),
  tagger: ({ config }) => ({ tagResource, untagResource }),
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    dependencies: { subnets, securityGroups },
    config,
  }) =>
    pipe(
      tap(() => {
        assert(Array.isArray(subnets));
      }),
      () => otherProps,
      defaultsDeep({
        Type: "application",
        Scheme: "internet-facing",
        Tags: buildTags({ name, config, namespace, UserTags: Tags }),
        Subnets: pipe(
          subnets,
          map((subnet) => getField(subnet, "SubnetId"))
        ),
      }),
      when(
        () => securityGroups,
        defaultsDeep({
          SecurityGroups: pipe(
            securityGroups,
            map((securityGroup) => getField(securityGroup, "GroupId"))
          ),
        })
      ),
      tap((result) => {
        assert(result);
      })
    )(),
});
