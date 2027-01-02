// What the clusters cost: the brokers with their storage, or the hours of a serverless one
// https://aws.amazon.com/msk/pricing
import { get, pipe, startsWith, switchCase } from "riocuru";

const SECONDS = { minimumSeconds: 1 };

const brokerItem = ({
  NumberOfBrokerNodes = NaN,
  BrokerNodeGroupInfo: { InstanceType } = {},
}) => ({
  name: InstanceType,
  hour: ["Broker", InstanceType],
  quantity: NumberOfBrokerNodes,
  ...SECONDS,
});

const toVolume = get("BrokerNodeGroupInfo.StorageInfo.EbsStorageInfo", {});

const storageItem = ({ NumberOfBrokerNodes, ...provisioned }) =>
  pipe(provisioned, toVolume, ({ VolumeSize = NaN }) => ({
    name: "storage",
    month: ["Storage"],
    quantity: VolumeSize * NumberOfBrokerNodes,
    ...SECONDS,
  }));

const throughputItem = ({ NumberOfBrokerNodes, ...provisioned }) =>
  pipe(
    provisioned,
    toVolume,
    get("ProvisionedThroughput"),
    ({ VolumeThroughput = NaN }) => ({
      name: "throughput",
      month: ["Throughput"],
      quantity: VolumeThroughput * NumberOfBrokerNodes,
      ...SECONDS,
    })
  );

const isExpress = pipe(
  get("BrokerNodeGroupInfo.InstanceType", ""),
  startsWith("express.")
);

const hasThroughput = pipe(toVolume, get("ProvisionedThroughput.Enabled"));

// The Express brokers have no volume, their storage is billed by use.
const provisionedItems = switchCase(
  isExpress,
  (provisioned) => [brokerItem(provisioned)],
  hasThroughput,
  (provisioned) => [
    brokerItem(provisioned),
    storageItem(provisioned),
    throughputItem(provisioned),
  ],
  (provisioned) => [brokerItem(provisioned), storageItem(provisioned)]
);

export const clusterItems = switchCase(
  get("Serverless"),
  [{ name: "serverless", hour: ["Serverless"] }],
  pipe(get("Provisioned", {}), provisionedItems)
);
