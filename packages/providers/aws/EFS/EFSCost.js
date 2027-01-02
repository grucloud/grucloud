// What the provisioned throughput of the file systems costs, without their storage
// https://aws.amazon.com/efs/pricing
import { all, eq, get, switchCase } from "riocuru";

const throughputItem = ({ ProvisionedThroughputInMibps = NaN }) => ({
  name: "provisioned throughput",
  month: ["EfsThroughput"],
  quantity: ProvisionedThroughputInMibps,
});

// The other modes only bill the storage and the data which is read and written.
// cost: cost.costOf(fileSystemItems)
export const fileSystemItems = switchCase(
  eq(get("ThroughputMode"), "provisioned"),
  all([throughputItem]),
  []
);
