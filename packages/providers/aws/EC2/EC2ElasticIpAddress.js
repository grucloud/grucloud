import {
  and,
  applyTo,
  assign,
  defaultsDeep,
  eq,
  flatMap,
  get,
  isEmpty,
  not,
  or,
  pick,
  pipe,
  some,
  tap,
  when,
  startsWith,
} from "riocuru";
import assert from "node:assert";

import { getByNameCore } from "@grucloud/core/Common.js";
import { findNameInTagsOrId, buildTags } from "../AwsCommon.js";

import { tagResource, untagResource } from "./EC2Common.js";

const findId = () => get("AllocationId");
const pickId = pick(["AllocationId"]);

// "ELB app/my-load-balancer/50dc6c495c0c9188" for an application load balancer
const fetchNetworkInterfaceDescription = ({ endpoint }) =>
  pipe(
    ({ NetworkInterfaceId }) => ({
      Filters: [{ Name: "network-interface-id", Values: [NetworkInterfaceId] }],
    }),
    endpoint().describeNetworkInterfaces,
    get("NetworkInterfaces[0].Description")
  );

const isAttachedTo = (prefix) =>
  pipe(get("NetworkInterfaceDescription", ""), startsWith(prefix));

// A network load balancer only gives the AllocationId of the addresses chosen by the user.
const isChosenByUser =
  ({ lives, config }) =>
  ({ AllocationId }) =>
    pipe(
      config,
      ({ providerName }) => ({
        type: "LoadBalancer",
        group: "ElasticLoadBalancingV2",
        providerName,
      }),
      lives.getByType,
      applyTo(),
      flatMap(get("live.AvailabilityZones", [])),
      flatMap(get("LoadBalancerAddresses", [])),
      some(eq(get("AllocationId"), AllocationId))
    );

// AWS allocates the addresses of the internet-facing load balancers and of the publicly accessible databases,
// and lists them with the others.
// The user can only choose the ones of the network load balancers.
const managedByOther = ({ lives, config }) =>
  or(
    isAttachedTo("ELB app/"),
    isAttachedTo("RDSNetworkInterface"),
    and(
      isAttachedTo("ELB net/"),
      pipe(get("Tags"), isEmpty),
      not(isChosenByUser({ lives, config }))
    )
  );

const decorate = ({ endpoint, lives, config }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
      assert(lives);
      assert(config);
    }),
    assign({
      Arn: pipe(
        ({ AllocationId }) =>
          `arn:${config.partition}:ec2:${
            config.region
          }:${config.accountId()}:eip-allocation/${AllocationId}`
      ),
    }),
    when(
      get("NetworkInterfaceId"),
      assign({
        NetworkInterfaceDescription: fetchNetworkInterfaceDescription({
          endpoint,
        }),
      })
    )
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/MyModule.html
export const EC2ElasticIpAddress = ({ compare, cost }) => ({
  type: "ElasticIpAddress",
  cost: cost.costOf(() => [
    { name: "public address", hour: ["PublicAddress"], minimumSeconds: 60 },
  ]),
  package: "ec2",
  client: "EC2",
  propertiesDefault: {},
  omitProperties: [
    "Arn",
    "InstanceId",
    "NetworkInterfaceDescription",
    "PrivateIpAddress",
    "PublicIpv4Pool",
    "NetworkBorderGroup",
  ],
  filterLive: () => pick([]),
  //compare: compare({ filterAll: () => pipe([pick([])]) }),
  dependencies: {},
  findName: findNameInTagsOrId({ findId }),
  findId,
  managedByOther,
  cannotBeDeleted: managedByOther,
  ignoreErrorCodes: ["InvalidAllocationID.NotFound"],
  getById: {
    method: "describeAddresses",
    getField: "Addresses",
    pickId: ({ AllocationId }) => ({
      AllocationIds: [AllocationId],
    }),
    decorate,
  },
  getList: {
    method: "describeAddresses",
    getParam: "Addresses",
    decorate,
  },
  create: {
    method: "allocateAddress",
  },
  destroy: {
    method: "releaseAddress",
    pickId,
  },
  getByName: getByNameCore,
  tagger: ({ config }) => ({
    tagResource,
    untagResource,
  }),
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    config,
  }) =>
    pipe(
      () => ({}),
      defaultsDeep(otherProps),
      defaultsDeep({
        Domain: "vpc",
        TagSpecifications: [
          {
            ResourceType: "elastic-ip",
            Tags: buildTags({ config, namespace, name, UserTags: Tags }),
          },
        ],
      })
    )(),
});
