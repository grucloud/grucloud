import { describe, it } from "node:test";
import {
  assertPrices,
  costAssertions,
  readPrices,
} from "../../test/costAssertions.js";
import createSpecs from "../MSKSpec.js";
import priceLists from "../MSKPriceLists.js";

const { hour, month } = readPrices("MSK");
const { assertMinimum, assertMonthly, assertPriced } =
  costAssertions(createSpecs);

const type = "ClusterV2";

const provisioned = ({ InstanceType = "kafka.m5.large", EbsStorageInfo }) => ({
  Provisioned: {
    BrokerNodeGroupInfo: { InstanceType, StorageInfo: { EbsStorageInfo } },
    NumberOfBrokerNodes: 3,
  },
});

const BROKERS = hour.Broker["kafka.m5.large"] * 730 * 3;

describe("MSKPrices", () => {
  it("the brokers with their storage", () => {
    assertPriced({
      type,
      properties: provisioned({ EbsStorageInfo: { VolumeSize: 1000 } }),
      expected: [BROKERS, month.Storage * 3000],
    });
  });

  it("the provisioned throughput of each broker", () => {
    assertPriced({
      type,
      properties: provisioned({
        EbsStorageInfo: {
          ProvisionedThroughput: { Enabled: true, VolumeThroughput: 300 },
          VolumeSize: 1000,
        },
      }),
      expected: [BROKERS, month.Storage * 3000, month.Throughput * 900],
    });
    assertPriced({
      type,
      properties: provisioned({
        EbsStorageInfo: {
          ProvisionedThroughput: { Enabled: false },
          VolumeSize: 1000,
        },
      }),
      expected: [BROKERS, month.Storage * 3000],
    });
  });

  it("the Express brokers, without a volume", () => {
    assertPriced({
      type,
      properties: provisioned({ InstanceType: "express.m7g.large" }),
      expected: [hour.Broker["express.m7g.large"] * 730 * 3],
    });
  });

  it("does not know a volume without a size", () => {
    assertMonthly({
      type,
      properties: provisioned({}),
      expected: [BROKERS, NaN],
    });
  });

  it("a serverless cluster without its partitions", () => {
    assertPriced({
      type,
      properties: { Serverless: { VpcConfigs: [] } },
      expected: [hour.Serverless * 730],
    });
  });

  it("bills the brokers by the second, and a serverless cluster for 1 hour", () => {
    assertMinimum({
      type,
      properties: provisioned({ EbsStorageInfo: { VolumeSize: 1000 } }),
      expected: [BROKERS / 730 / 3600, (month.Storage * 3000) / 730 / 3600],
    });
    assertMinimum({
      type,
      properties: { Serverless: {} },
      expected: [hour.Serverless],
    });
  });

  it("has a free configuration", () => {
    assertPriced({ type: "Configuration", expected: [] });
  });

  it("does not take what is billed by use", () => {
    assertPrices({
      priceLists,
      lines: [
        {
          usage: "USE1-Express.m7g.large",
          operation: "RunBroker",
          unit: "hours",
        },
        {
          usage: "USE1-Express.Storage",
          operation: "Storage",
          unit: "GB-Mo",
          price: 2,
        },
        {
          usage: "USE1-KafkaServerless-PartitionHours",
          operation: "Serverless",
          unit: "hours",
          price: 3,
        },
      ],
      expected: [{ path: ["hour", "Broker", "express.m7g.large"], price: 1 }],
    });
  });

  it("does not know the price without an instance type", () => {
    assertMonthly({
      type,
      properties: { Provisioned: {} },
      expected: [NaN, NaN],
    });
  });
});
