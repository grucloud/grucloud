// What the streams and their consumers cost without any data
// https://aws.amazon.com/kinesis/data-streams/pricing
import { all, eq, get, gt, pipe, switchCase } from "riocuru";
import { dependencyProperties } from "../AwsCost.js";

// The one of each shard, included in its price
const FREE_RETENTION = 24;

const isOnDemand = eq(get("StreamModeDetails.StreamMode"), "ON_DEMAND");

const streamItem = () => ({ name: "stream", hour: ["KinesisOnDemandStream"] });

const shardItem = ({ ShardCount = NaN }) => ({
  name: "shards",
  hour: ["KinesisShard"],
  quantity: ShardCount,
});

const retentionItem = ({ ShardCount = NaN }) => ({
  name: "extended retention",
  hour: ["KinesisExtendedRetention"],
  quantity: ShardCount,
});

// cost: cost.costOf(streamItems)
export const streamItems = switchCase(
  isOnDemand,
  all([streamItem]),
  gt(get("RetentionPeriodHours", FREE_RETENTION), FREE_RETENTION),
  all([shardItem, retentionItem]),
  all([shardItem])
);

// A consumer pays for each shard of its stream, and only for the data of an on-demand one.
const consumerItem = ({ ShardCount = NaN } = {}) => ({
  name: "shards",
  hour: ["KinesisConsumer"],
  quantity: ShardCount,
});

// cost: cost.costWith(consumerItems)
export const consumerItems = (context) => () =>
  pipe(
    context,
    dependencyProperties("stream"),
    switchCase(isOnDemand, [], all([consumerItem]))
  );
