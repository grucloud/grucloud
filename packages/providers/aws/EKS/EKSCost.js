// What the clusters and their nodes cost
// https://aws.amazon.com/eks/pricing
import {
  all,
  applyTo,
  assign,
  eq,
  get,
  isIn,
  map,
  or,
  pipe,
  startsWith,
  switchCase,
} from "riocuru";
import { dependencyProperties } from "../AwsCost.js";

const clusterItem = () => ({ name: "cluster", hour: ["KubernetesCluster"] });

// A provisioned control plane is billed in addition to the cluster.
const controlPlaneItem = ({ controlPlaneScalingConfig: { tier } }) => ({
  name: "control plane",
  hour: ["ControlPlane", tier],
});

const hasStandardControlPlane = pipe(
  get("controlPlaneScalingConfig.tier", "standard"),
  eq("standard")
);

// cost: cost.costOf(clusterItems)
export const clusterItems = switchCase(
  hasStandardControlPlane,
  all([clusterItem]),
  all([clusterItem, controlPlaneItem])
);

// Only the on-demand Linux instances have a known price.
const toTenancy = switchCase(
  or(
    pipe(get("capacityType", "ON_DEMAND"), isIn(["SPOT", "CAPACITY_BLOCK"])),
    pipe(get("amiType", ""), startsWith("WINDOWS"))
  ),
  "Unknown",
  "Instance"
);

// What EKS starts when neither the node group nor its launch template tells it
const DEFAULT_INSTANCE = "t3.medium";

// EKS takes the first type as long as AWS has some.
const toOwnInstanceType = get("instanceTypes[0]", DEFAULT_INSTANCE);

const toOwnNode = all({
  InstanceType: toOwnInstanceType,
  volumes: ({ diskSize = 20 }) => [{ size: diskSize }],
});

const toVolume = all({
  VolumeType: get("Ebs.VolumeType"),
  size: get("Ebs.VolumeSize"),
});

// Without mapping, the image gives the size of the volume.
const toTemplateNode = (properties) =>
  all({
    InstanceType: get("InstanceType", toOwnInstanceType(properties)),
    volumes: pipe(get("BlockDeviceMappings", [{}]), map(toVolume)),
  });

// The launch template is not in the infrastructure code.
const toUnknownNode = all({
  InstanceType: get("instanceTypes[0]", "unknown"),
  volumes: () => [{}],
});

const hasTemplate = pipe(
  get("dependencies"),
  applyTo(),
  get("launchTemplate"),
  Boolean
);

const toTemplateData = pipe(
  dependencyProperties("launchTemplate"),
  get("LaunchTemplateData")
);

const toNode = (context) => (properties) =>
  pipe(
    context,
    switchCase(
      hasTemplate,
      pipe(
        toTemplateData,
        switchCase(Boolean, toTemplateNode(properties), () =>
          toUnknownNode(properties)
        )
      ),
      () => toOwnNode(properties)
    )
  );

const nodeItems =
  ({ volumeItem }) =>
  ({ count, tenancy, node: { InstanceType, volumes } }) => [
    {
      name: "instance",
      hour: [tenancy, InstanceType],
      quantity: count,
      minimumSeconds: 60,
    },
    ...pipe(volumes, map(pipe(assign({ count: () => count }), volumeItem))),
  ];

// cost: cost.costWith(nodeGroupItems(cost))
export const nodeGroupItems = (cost) => (context) =>
  pipe(
    all({
      count: get("scalingConfig.desiredSize", 1),
      tenancy: toTenancy,
      node: toNode(context),
    }),
    // A group can start without nodes, and grow with the load.
    switchCase(eq(get("count"), 0), [], nodeItems(cost))
  );
