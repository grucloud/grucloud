// What the instances of a group and their volumes cost
// https://aws.amazon.com/ec2/autoscaling/pricing
import { all, assign, eq, get, not, or, pipe, switchCase } from "riocuru";
import { dependencyProperties } from "../AwsCost.js";

const toTemplate = pipe(
  dependencyProperties("launchTemplate"),
  get("LaunchTemplateData")
);

const toConfiguration = dependencyProperties("launchConfiguration");

// A launch template, or a launch configuration. Without them, the type of the instances is not known.
const toLaunch = pipe(
  all([toTemplate, toConfiguration]),
  ([template, configuration]) => template ?? configuration ?? {}
);

// Only the shared on-demand instances have a known price.
const isSpot = or(
  eq(get("InstanceMarketOptions.MarketType"), "spot"),
  get("SpotPrice")
);

const hasOwnTenancy = or(
  pipe(get("Placement.Tenancy", "default"), not(eq("default"))),
  pipe(get("PlacementTenancy", "default"), not(eq("default")))
);

const toTenancy = switchCase(or(isSpot, hasOwnTenancy), "Unknown", "Instance");

const launchItems =
  ({ attachedVolumeItems }) =>
  ({ count, tenancy, InstanceType, BlockDeviceMappings }) => [
    {
      name: "instances",
      hour: [tenancy, InstanceType],
      quantity: count,
      minimumSeconds: 60,
    },
    ...attachedVolumeItems({ BlockDeviceMappings, count }),
  ];

// The policy has several instance types, or Spot instances.
const MIXED = [{ name: "instances", hour: ["Unknown"] }];

const toCount = ({ MinSize = 0, DesiredCapacity = MinSize }) => DesiredCapacity;

// cost: cost.costWith(groupItems(cost))
export const groupItems = (cost) => (context) =>
  switchCase(
    pipe(toCount, eq(0)),
    [],
    get("MixedInstancesPolicy"),
    MIXED,
    (group) =>
      pipe(
        context,
        toLaunch,
        assign({ count: () => toCount(group), tenancy: toTenancy }),
        launchItems(cost)
      )
  );
