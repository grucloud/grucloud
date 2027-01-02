import { describe, it } from "node:test";
import { forEach } from "riocuru";
import {
  assertPrices,
  costAssertions,
  readPrices,
} from "../../test/costAssertions.js";
import createSpecs from "../DMSSpec.js";
import priceLists from "../DMSPriceLists.js";

const { hour, month } = readPrices("DMS");
const { assertMonthly, assertPriced, assertMinimum } =
  costAssertions(createSpecs);

const type = "ReplicationInstance";

const assertFree = forEach((type) => assertPriced({ type, expected: [] }));

describe("DMSPrices", () => {
  it("bills 1 hour at least", () => {
    assertMinimum({
      type,
      properties: {
        ReplicationInstanceClass: "dms.t3.micro",
        AllocatedStorage: 150,
      },
      expected: [
        hour.Instance.single["dms.t3.micro"],
        (month.Storage.single * 100) / 730,
      ],
    });
  });

  it("ReplicationInstance with the storage that its price includes", () => {
    assertPriced({
      type,
      properties: {
        ReplicationInstanceClass: "dms.t3.micro",
        AllocatedStorage: 50,
      },
      expected: [hour.Instance.single["dms.t3.micro"] * 730],
    });
    assertPriced({
      type,
      properties: {
        ReplicationInstanceClass: "dms.r5.large",
        AllocatedStorage: 100,
      },
      expected: [hour.Instance.single["dms.r5.large"] * 730],
    });
    assertPriced({
      type,
      properties: { ReplicationInstanceClass: "dms.r5.large" },
      expected: [hour.Instance.single["dms.r5.large"] * 730],
    });
  });

  it("adds the other storage, in several zones", () => {
    assertPriced({
      type,
      properties: {
        ReplicationInstanceClass: "dms.t3.medium",
        AllocatedStorage: 80,
      },
      expected: [
        hour.Instance.single["dms.t3.medium"] * 730,
        month.Storage.single * 30,
      ],
    });
    assertPriced({
      type,
      properties: {
        ReplicationInstanceClass: "dms.c5.large",
        AllocatedStorage: 150,
        MultiAZ: true,
      },
      expected: [
        hour.Instance.multi["dms.c5.large"] * 730,
        month.Storage.multi * 50,
      ],
    });
  });

  it("does not know the price of another class", () => {
    assertMonthly({
      type,
      properties: { ReplicationInstanceClass: "dms.x9.large" },
      expected: [NaN],
    });
  });

  it("has free resources", () => {
    assertFree([
      "Certificate",
      "Endpoint",
      "EventSubscription",
      "ReplicationSubnetGroup",
      "ReplicationTask",
    ]);
  });

  it("does not take the free tier for the price", () => {
    assertPrices({
      priceLists,
      lines: [
        {
          usage: "Global-InstanceUsg:dms.t3.micro",
          operation: "CreateDMSInstance",
          price: 0,
        },
        {
          usage: "EU-InstanceUsg:dms.t3.micro",
          operation: "CreateDMSInstance",
        },
        {
          usage: "EU-DMS:Multi-AZ-GP2-Storage",
          operation: "CreateDMSInstance",
          unit: "GB-Mo",
        },
      ],
      expected: [
        { path: ["hour", "Instance", "single", "dms.t3.micro"], price: 1 },
        { path: ["month", "Storage", "multi"], price: 1 },
      ],
    });
  });
});
