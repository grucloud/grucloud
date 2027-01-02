import { describe, it } from "node:test";
import { costAssertions, readPrices } from "../../test/costAssertions.js";
import createSpecs from "../KinesisSpec.js";

const {
  KinesisConsumer,
  KinesisExtendedRetention,
  KinesisOnDemandStream,
  KinesisShard,
} = readPrices("Kinesis").hour;
const { assertMinimum, assertMonthly, assertPriced } =
  costAssertions(createSpecs);

const type = "Stream";

const ON_DEMAND = { StreamModeDetails: { StreamMode: "ON_DEMAND" } };

const consumerOf = (properties) => ({
  type: "StreamConsumer",
  dependencies: () => ({ stream: { getProperties: () => properties } }),
});

describe("KinesisPrices", () => {
  it("Stream, for each of its shards", () => {
    assertPriced({
      type,
      properties: { ShardCount: 2, RetentionPeriodHours: 24 },
      expected: [KinesisShard * 730 * 2],
    });
    assertMinimum({
      type,
      properties: { ShardCount: 2 },
      expected: [KinesisShard * 2],
    });
  });

  it("has the extended retention", () => {
    assertPriced({
      type,
      properties: { ShardCount: 2, RetentionPeriodHours: 48 },
      expected: [KinesisShard * 730 * 2, KinesisExtendedRetention * 730 * 2],
    });
  });

  it("has another price on demand", () => {
    assertPriced({
      type,
      properties: { ...ON_DEMAND, RetentionPeriodHours: 48 },
      expected: [KinesisOnDemandStream * 730],
    });
  });

  it("StreamConsumer, for each shard of its stream", () => {
    assertPriced({
      ...consumerOf({ ShardCount: 3 }),
      expected: [KinesisConsumer * 730 * 3],
    });
    assertPriced({ ...consumerOf(ON_DEMAND), expected: [] });
  });

  it("does not know the price without the shards", () => {
    assertMonthly({ type, expected: [NaN] });
    assertMonthly({ type: "StreamConsumer", expected: [NaN] });
  });
});
