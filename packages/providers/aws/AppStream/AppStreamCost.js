// What the instances of the fleets and the image builders cost, without the fees of the users
// https://aws.amazon.com/appstream2/pricing
import { all, eq, get, switchCase } from "riocuru";

// A multi-session fleet has a number of sessions, that its instances share.
const toInstanceCount = ({
  ComputeCapacity: { DesiredInstances, DesiredSessions = NaN } = {},
  MaxSessionsPerInstance = 1,
}) => DesiredInstances ?? Math.ceil(DesiredSessions / MaxSessionsPerInstance);

const runningItem = (fleet) => ({
  name: "instances",
  hour: ["AppStreamInstance", fleet.InstanceType],
  quantity: toInstanceCount(fleet),
});

// It costs more when a user has a session.
const stoppedItem = (fleet) => ({
  name: "stopped instances",
  hour: ["AppStreamStoppedInstance"],
  quantity: toInstanceCount(fleet),
});

// An elastic fleet only pays the sessions.
// cost: cost.costOf(fleetItems)
export const fleetItems = switchCase(
  eq(get("FleetType"), "ELASTIC"),
  [],
  eq(get("FleetType"), "ALWAYS_ON"),
  all([runningItem]),
  all([stoppedItem])
);

// cost: cost.costOf(imageBuilderItems)
export const imageBuilderItems = ({ InstanceType }) => [
  { name: "instance", hour: ["AppStreamInstance", InstanceType] },
];
