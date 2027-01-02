// What the flows cost when they run, without their traffic
// https://aws.amazon.com/mediaconnect/pricing
import { get, isNotEmpty, pipe, switchCase } from "riocuru";

// The price of uncompressed video depends on its resolution.
const UNKNOWN = "Unknown";

const toSize = switchCase(
  pipe(get("MediaStreams"), isNotEmpty),
  UNKNOWN,
  get("FlowSize", "MEDIUM")
);

// A flow is created without being started.
// cost: cost.costOf(flowItems)
export const flowItems = (flow) => [
  {
    name: "flow",
    hour: ["MediaConnectFlow", toSize(flow)],
    minimumSeconds: 0,
  },
];
