// What a broker costs: its instances, and their disks
// https://aws.amazon.com/amazon-mq/pricing
import { and, eq, get, or, pipe, switchCase, toLowerCase } from "riocuru";

// Billed by the second
const MINIMUM = { minimumSeconds: 1 };

// The disk of each node in GB
// https://docs.aws.amazon.com/amazon-mq/latest/developer-guide/rmq-broker-instance-types.html
const CLUSTER_DISKS = {
  "mq.m7g.medium": 5,
  "mq.m7g.large": 15,
  "mq.m7g.xlarge": 25,
  "mq.m7g.2xlarge": 45,
  "mq.m7g.4xlarge": 90,
  "mq.m7g.8xlarge": 175,
  "mq.m7g.12xlarge": 260,
  "mq.m7g.16xlarge": 345,
};

// AWS gives "ActiveMQ", and accepts "ACTIVEMQ"
const toEngine = pipe(get("EngineType", ""), toLowerCase);

const isCluster = eq(get("DeploymentMode"), "CLUSTER_MULTI_AZ");

const toClusterDisk = ({ HostInstanceType }) =>
  pipe(CLUSTER_DISKS, get([HostInstanceType]));

const toDiskSize = switchCase(
  get("StorageSize"),
  get("StorageSize"),
  and(isCluster, toClusterDisk),
  toClusterDisk,
  eq(get("HostInstanceType"), "mq.t3.micro"),
  20,
  200
);

const toNodes = switchCase(isCluster, 3, 1);

// The other ActiveMQ brokers use EFS, billed by what it contains.
const hasDisk = or(
  eq(toEngine, "rabbitmq"),
  eq(pipe(get("StorageType", ""), toLowerCase), "ebs")
);

const instanceItem = (broker) => ({
  name: "instance",
  hour: [
    "Broker",
    toEngine(broker),
    broker.DeploymentMode,
    broker.HostInstanceType,
  ],
  ...MINIMUM,
});

const diskItem = (broker) => ({
  name: "storage",
  month: ["Storage", toEngine(broker)],
  quantity: toDiskSize(broker) * toNodes(broker),
  ...MINIMUM,
});

const replicationItem = () => ({
  name: "replication",
  hour: ["Replication"],
  ...MINIMUM,
});

const isReplicated = eq(get("DataReplicationMode"), "CRDR");

const itemWhen = ({ condition, toItem }) =>
  switchCase(
    condition,
    pipe(toItem, (item) => [item]),
    []
  );

export const brokerItems = (broker) => [
  instanceItem(broker),
  ...itemWhen({ condition: hasDisk, toItem: diskItem })(broker),
  ...itemWhen({ condition: isReplicated, toItem: replicationItem })(broker),
];
