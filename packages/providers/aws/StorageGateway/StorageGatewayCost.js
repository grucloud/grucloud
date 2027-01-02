// What the gateways cost, without the data
// https://aws.amazon.com/storagegateway/pricing
import { eq, get, switchCase } from "riocuru";

// The other types only pay the data that they write, and their storage.
// cost: cost.costOf(gatewayItems)
export const gatewayItems = switchCase(
  eq(get("GatewayType"), "FILE_FSX_SMB"),
  [{ name: "gateway", hour: ["FsxFileGateway"] }],
  []
);
