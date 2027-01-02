import assert from "node:assert";
import {
  all,
  and,
  assign,
  callProp,
  defaultsDeep,
  eq,
  filter,
  find,
  first,
  get,
  identity,
  includes,
  isEmpty,
  last,
  lt,
  map,
  omit,
  pick,
  pipe,
  prepend,
  some,
  switchCase,
  tap,
  tryCatch,
  unless,
  when,
  replace,
  split,
} from "riocuru";

import Logger from "@grucloud/core/logger.js";
const logger = Logger({ prefix: "EC2Subnet" });

import { getField } from "@grucloud/core/ProviderCommon.js";
import { tos } from "@grucloud/core/tos.js";

import { getByNameCore } from "@grucloud/core/Common.js";
import {
  cidrSubnetV6,
  cidrSubnetV4,
  cidrContains,
  cidrsToNewBits,
  cidrsToNetworkNumber,
  cidrToSubnetPrefixV6,
  ipToInt32,
} from "@grucloud/cidr";

import {
  findNameInTags,
  findNameInTagsOrId,
  buildTags,
  destroyNetworkInterfaces,
  arnFromId,
} from "../AwsCommon.js";

import {
  tagResource,
  untagResource,
  getResourceNameFromTag,
  buildAvailabilityZone,
} from "./EC2Common.js";

const SubnetAttributes = [
  "MapPublicIpOnLaunch",
  "CustomerOwnedIpv4Pool",
  "MapCustomerOwnedIpOnLaunch",
  "MapPublicIpOnLaunch",
  "AssignIpv6AddressOnCreation",
  "EnableDns64",
];

const isDefault = () => get("DefaultForAz");
const cannotBeDeleted = isDefault;
const managedByOther = isDefault;

const findId = () => get("SubnetId");
const pickId = pick(["SubnetId"]);

const findCidr = switchCase(
  get("CidrBlock"),
  get("CidrBlock"),
  pipe(get("Ipv6CidrBlockAssociationSet"), first, get("Ipv6CidrBlock"))
);

// "100.64.10.0/24" => "100.64.10.0", "2600:1f18:26dd:fe00::/64" => "2600:1f18:26dd:fe00"
const cidrToSuffix = replace(/(::)?\/\d+$/, "");

// The order of the addresses, the IPv4 ones first
const cidrToSortKey = switchCase(
  includes(":"),
  identity,
  pipe(
    cidrToSuffix,
    ipToInt32,
    (start) => `${start}`,
    callProp("padStart", 10, "0")
  )
);

const hasSameName = (subnet) =>
  and(
    eq(get("VpcId"), subnet.VpcId),
    eq(findNameInTags(), findNameInTags()(subnet))
  );

const isBefore = (subnet) =>
  lt(pipe(findCidr, cidrToSortKey), cidrToSortKey(findCidr(subnet)));

// Some subnets of a VPC may have the same tag "Name", for instance the ones of a secondary range.
// The first one keeps this name, the others get their address too.
const assignDistinctNames = (subnets) =>
  pipe(
    subnets,
    map(
      when(
        and(findNameInTags(), (subnet) =>
          pipe(subnets, some(and(hasSameName(subnet), isBefore(subnet))))
        ),
        assign({
          DistinctName: pipe(
            all({
              name: findNameInTags(),
              suffix: pipe(findCidr, cidrToSuffix),
            }),
            ({ name, suffix }) => `${name}-${suffix}`
          ),
        })
      )
    )
  );

const findName = ({ lives, config }) =>
  pipe(
    all({
      vpcName: (live) =>
        pipe(
          () => live,
          get("VpcId"),
          lives.getById({
            type: "Vpc",
            group: "EC2",
            providerName: config.providerName,
          }),
          get("name", live.VpcId),
          tap((name) => {
            assert(name, "no vpc name in subnet");
          })
        )(),
      subnetName: switchCase(
        get("DefaultForAz"),
        pipe(get("AvailabilityZone", ""), last, prepend("subnet-default-")),
        get("DistinctName"),
        get("DistinctName"),
        findNameInTagsOrId({ findId })({ lives, config })
      ),
    }),
    ({ vpcName, subnetName }) => `${vpcName}::${subnetName}`
  );

const decorate = ({ endpoint, config }) =>
  pipe(
    tap((params) => {
      assert(config);
    }),
    assign({
      Arn: pipe(
        get("SubnetId"),
        prepend("subnet/"),
        arnFromId({ service: "ec2", config })
      ),
    })
  );

const omitAssignIpv6AddressOnCreationIfIpv6Native = when(
  get("Ipv6Native"),
  omit(["AssignIpv6AddressOnCreation"])
);

export { omitAssignIpv6AddressOnCreationIfIpv6Native };

const getFirstIpv6CidrBlock = pipe(
  get("Ipv6CidrBlockAssociationSet"),
  first,
  get("Ipv6CidrBlock")
);

const filterLiveSubnetV4 = ({ lives, providerConfig }) =>
  pipe(
    tap((params) => {
      assert(lives);
      assert(providerConfig);
    }),
    when(get("CidrBlock"), (live) =>
      pipe(
        () => lives,
        find(eq(get("id"), live.VpcId)),
        get("live.CidrBlock"),
        (vpcCidr) => ({ vpcCidr, subnetCidr: live.CidrBlock }),
        switchCase(
          cidrContains,
          (cidrs) =>
            pipe(
              live,
              assign({
                NewBits: () => cidrsToNewBits(cidrs),
                NetworkNumber: () => cidrsToNetworkNumber(cidrs),
              }),
              omit(["CidrBlock"])
            ),
          // In a secondary range of the VPC: the address range is kept as it is
          () => live
        )
      )()
    )
  );

const filterLiveSubnetV6 = when(
  getFirstIpv6CidrBlock,
  assign({
    Ipv6SubnetPrefix: pipe(getFirstIpv6CidrBlock, cidrToSubnetPrefixV6),
  })
);

// The secondary range of the VPC which has this subnet, if any
const findCidrBlockAssociationId =
  ({ lives, config }) =>
  ({ VpcId, CidrBlock }) =>
    pipe(
      lives.getByType({
        type: "VpcIpv4CidrBlockAssociation",
        group: "EC2",
        providerName: config.providerName,
      }),
      find(
        and(
          () => CidrBlock,
          eq(get("live.VpcId"), VpcId),
          pipe(
            get("live.CidrBlock"),
            (vpcCidr) => ({ vpcCidr, subnetCidr: CidrBlock }),
            cidrContains
          )
        )
      ),
      get("id")
    )();

const extractSubnetName = pipe(split("::"), last);

const modifySubnetAttribute = ({ endpoint, SubnetId }) =>
  pipe(
    tap((params) => {
      assert(SubnetId);
    }),
    map.entries(
      tryCatch(
        ([key, Value]) =>
          pipe(
            () => ({ [key]: { Value }, SubnetId }),
            tap((params) => {
              logger.debug(`modifySubnetAttribute ${JSON.stringify(params)}`);
            }),
            endpoint().modifySubnetAttribute,
            () => [key, Value]
          )(),
        (error, [key]) =>
          pipe(
            tap(() => {
              logger.error(
                `modifySubnetAttribute ${JSON.stringify({
                  error,
                  key,
                })}`
              );
            }),
            () => [key, { error: { error } }]
          )()
      )
    ),

    tap.if(some(get("error")), (results) =>
      Promise.reject(Error(`modifySubnetAttribute error: ${tos(results)}`))
    )
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/NetworkSubnet.html
export const EC2Subnet = ({ compare, cost }) => ({
  type: "Subnet",
  cost: cost.free,
  package: "ec2",
  client: "EC2",
  // AWS accepts it in another operation, or under another name
  keepProperties: [
    "AssignIpv6AddressOnCreation",
    "CustomerOwnedIpv4Pool",
    "EnableDns64",
    "EnableLniAtDeviceIndex",
    "MapCustomerOwnedIpOnLaunch",
    "MapPublicIpOnLaunch",
  ],
  findName,
  findId,
  ignoreErrorCodes: ["InvalidSubnetID.NotFound"],
  cannotBeDeleted,
  managedByOther,
  isDefault,
  getResourceName: () =>
    pipe(
      switchCase(
        get("DefaultForAz"),
        pipe(get("AvailabilityZone", ""), last, prepend("subnet-default-")),
        get("DistinctName"),
        get("DistinctName"),
        get("Tags"),
        getResourceNameFromTag(),
        get("SubnetId")
      )
    ),
  inferName:
    ({ resourceName, dependenciesSpec: { vpc } }) =>
    () =>
      pipe(
        tap((params) => {
          assert(vpc);
          assert(resourceName);
        }),
        () => resourceName,
        split("::"),
        last,
        prepend("::"),
        prepend(vpc)
      )(),
  omitProperties: [
    "VpcId",
    "AvailabilityZoneId",
    "SubnetId",
    "Ipv6CidrBlockAssociationSet",
    "SubnetArn",
    "OutpostArn",
    //TODO
    "DistinctName",
    "Arn",
  ],
  // An address range cannot be changed
  omitPropertiesDiff: ["CidrBlock"],
  propertiesDefault: {
    MapPublicIpOnLaunch: false,
    MapCustomerOwnedIpOnLaunch: false,
    AssignIpv6AddressOnCreation: false,
    EnableDns64: false,
    Ipv6Native: false,
    //TODO
    // PrivateDnsNameOptionsOnLaunch: {
    //   HostnameType: "ip-name",
    //   EnableResourceNameDnsARecord: false,
    //   EnableResourceNameDnsAAAARecord: false,
    // },
  },
  compare: compare({
    filterAll: () => pipe(omitAssignIpv6AddressOnCreationIfIpv6Native),
    filterLive: () =>
      pipe(
        when(
          get("Ipv6CidrBlockAssociationSet"),
          assign({
            Ipv6CidrBlock: pipe(
              get("Ipv6CidrBlockAssociationSet"),
              first,
              get("Ipv6CidrBlock")
            ),
          })
        )
      ),
  }),
  filterLive: ({ lives, providerConfig }) =>
    pipe(
      omitAssignIpv6AddressOnCreationIfIpv6Native,
      filterLiveSubnetV4({ lives, providerConfig }),
      filterLiveSubnetV6,
      assign({
        AvailabilityZone: buildAvailabilityZone,
      })
    ),
  findDefault: ({ name, resources, dependencies }) =>
    pipe(
      tap(() => {
        assert(name);
        assert(resources);
        assert(dependencies);
        assert(dependencies.vpc);
      }),
      () => resources,
      find(and(get("isDefault"), eq(get("name"), name)))
    )(),
  dependencies: {
    vpc: {
      type: "Vpc",
      group: "EC2",
      //TODO
      parent: true,
      parentForName: true,
      dependencyId: ({ lives, config }) => get("VpcId"),
    },
    vpcIpv4CidrBlockAssociation: {
      type: "VpcIpv4CidrBlockAssociation",
      group: "EC2",
      dependencyId: findCidrBlockAssociationId,
    },
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#describeSubnets-property
  getById: {
    pickId: ({ SubnetId }) => ({
      Filters: [
        {
          Name: "subnet-id",
          Values: [SubnetId],
        },
      ],
    }),
    method: "describeSubnets",
    getField: "Subnets",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#describeSubnets-property
  getList: {
    method: "describeSubnets",
    getParam: "Subnets",
    decorate,
    transformListPost: () => assignDistinctNames,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#createSubnet-property
  create: {
    method: "createSubnet",
    filterPayload: omit(SubnetAttributes),
    pickCreated: () => get("Subnet"),
    pickId,
    postCreate:
      ({ endpoint, payload }) =>
      ({ SubnetId }) =>
        pipe(
          () => payload,
          pick(SubnetAttributes),
          filter(identity),
          modifySubnetAttribute({ endpoint, SubnetId })
        )(),
  },
  update:
    ({ endpoint, getById }) =>
    ({ name, payload, live, diff }) =>
      pipe(
        tap(() => {
          logger.info(`update subnet: ${name}`);
          //logger.debug(tos({ payload, diff }));
        }),
        () => diff.liveDiff.updated,
        modifySubnetAttribute({ endpoint, SubnetId: live.SubnetId }),
        tap(() => {
          logger.info(`updated subnet ${name}`);
        })
      )(),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EC2.html#deleteSubnet-property
  destroy: {
    pickId,
    preDestroy: ({ endpoint }) =>
      tap(({ SubnetId }) =>
        pipe(
          tap((params) => {
            assert(SubnetId);
          }),
          () => ({
            Name: "subnet-id",
            Values: [SubnetId],
          }),
          destroyNetworkInterfaces({ endpoint })
        )()
      ),
    method: "deleteSubnet",
  },
  getByName: getByNameCore,
  tagger: () => ({ tagResource: tagResource, untagResource: untagResource }),
  configDefault: ({
    name,
    namespace,
    properties: {
      Tags,
      NewBits,
      NetworkNumber,
      Ipv6SubnetPrefix,
      ...otherProps
    },
    dependencies: { vpc },
    config,
  }) =>
    pipe(
      tap(() => {
        assert(vpc);
      }),
      () => otherProps,
      defaultsDeep({
        VpcId: getField(vpc, "VpcId"),
        TagSpecifications: [
          {
            ResourceType: "subnet",
            Tags: buildTags({
              config,
              namespace,
              name: extractSubnetName(name),
              UserTags: Tags,
            }),
          },
        ],
      }),
      when(
        and(
          () => Number.isInteger(NewBits),
          () => vpc.live
        ),
        assign({
          CidrBlock: pipe(
            () => ({
              cidr: vpc.live.CidrBlock,
              newBits: NewBits,
              networkNumber: NetworkNumber,
            }),
            cidrSubnetV4
          ),
        })
      ),
      omitAssignIpv6AddressOnCreationIfIpv6Native,
      when(
        () => Ipv6SubnetPrefix,
        assign({
          Ipv6CidrBlock: pipe(
            () => vpc,
            get("live.Ipv6CidrBlockAssociationSet"),
            unless(
              isEmpty,
              pipe(
                first,
                get("Ipv6CidrBlock"),
                cidrSubnetV6({ subnetPrefix: Ipv6SubnetPrefix })
              )
            )
          ),
        })
      )
    )(),
});
