import { describe, it } from "node:test";
import { forEach, pipe } from "riocuru";
import {
  assertPrices,
  costAssertions,
  readPrices,
} from "../../test/costAssertions.js";
import createSpecs from "../MQSpec.js";
import priceLists from "../MQPriceLists.js";

const { hour, month } = readPrices("MQ");
const { activemq, rabbitmq } = hour.Broker;
const { assertMinimum, assertMonthly, assertPriced } =
  costAssertions(createSpecs);

const type = "Broker";

const active = {
  EngineType: "ActiveMQ",
  DeploymentMode: "SINGLE_INSTANCE",
  HostInstanceType: "mq.m5.large",
  StorageType: "efs",
};

const rabbit = { ...active, EngineType: "RabbitMQ", StorageType: "ebs" };

const cluster = { ...rabbit, DeploymentMode: "CLUSTER_MULTI_AZ" };

// The size of the disks of the whole broker, in GB
const DISKS = [
  { broker: rabbit, size: 200 },
  { broker: { ...rabbit, HostInstanceType: "mq.t3.micro" }, size: 20 },
  { broker: { ...rabbit, HostInstanceType: "mq.m7g.large" }, size: 200 },
  { broker: cluster, size: 600 },
  { broker: { ...cluster, HostInstanceType: "mq.m7g.large" }, size: 45 },
  {
    broker: { ...cluster, HostInstanceType: "mq.m7g.large", StorageSize: 75 },
    size: 225,
  },
];

describe("MQPrices", () => {
  it("ActiveMQ: the instance, and the disk unless it uses EFS", () => {
    assertPriced({
      type,
      properties: active,
      expected: [activemq.SINGLE_INSTANCE["mq.m5.large"] * 730],
    });
    assertPriced({
      type,
      properties: { ...active, StorageType: "EBS", EngineType: "ACTIVEMQ" },
      expected: [
        activemq.SINGLE_INSTANCE["mq.m5.large"] * 730,
        month.Storage.activemq * 200,
      ],
    });
  });

  it("ActiveMQ with a standby and a replication", () => {
    assertPriced({
      type,
      properties: {
        ...active,
        DeploymentMode: "ACTIVE_STANDBY_MULTI_AZ",
        DataReplicationMode: "CRDR",
      },
      expected: [
        activemq.ACTIVE_STANDBY_MULTI_AZ["mq.m5.large"] * 730,
        hour.Replication * 730,
      ],
    });
  });

  it("RabbitMQ with its disks", () =>
    pipe(
      DISKS,
      forEach(({ broker, size }) =>
        assertPriced({
          type,
          properties: broker,
          expected: [
            rabbitmq[broker.DeploymentMode][broker.HostInstanceType] * 730,
            month.Storage.rabbitmq * size,
          ],
        })
      )
    ));

  it("bills by the second", () => {
    assertMinimum({
      type,
      properties: active,
      expected: [activemq.SINGLE_INSTANCE["mq.m5.large"] / 3600],
    });
  });

  it("does not know the price of another instance", () => {
    assertMonthly({
      type,
      properties: { ...active, HostInstanceType: "mq.x9.large" },
      expected: [NaN],
    });
  });

  it("has a free configuration", () => {
    assertPriced({ type: "Configuration", expected: [] });
  });

  it("does not take the replication for an instance, nor the free tier", () => {
    assertPrices({
      priceLists,
      lines: [
        {
          usage: "USE1-Multi-AZUsage:mq.m5.2xl",
          operation: "CreateBroker:0001",
          price: 2,
        },
        {
          usage: "USE1-Multi-AZUsage:mq.m5.2xl",
          operation: "ActiveMQ-CRDR",
          price: 0.1,
        },
        { usage: "Global-MQ:StorageUsage", unit: "GB-Mo", price: 0 },
      ],
      expected: [
        {
          path: [
            "hour",
            "Broker",
            "activemq",
            "ACTIVE_STANDBY_MULTI_AZ",
            "mq.m5.2xlarge",
          ],
          price: 2,
        },
        { path: ["hour", "Replication"], price: 0.1 },
      ],
    });
  });
});
