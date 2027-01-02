import { describe, it } from "node:test";
import { forEach, pipe } from "riocuru";
import {
  assertPrices,
  costAssertions,
  readPrices,
} from "../../test/costAssertions.js";
import priceLists from "../AppStreamPriceLists.js";
import createSpecs from "../AppStreamSpec.js";

const { AppStreamInstance, AppStreamStoppedInstance } =
  readPrices("AppStream").hour;
const { assertMonthly, assertPriced } = costAssertions(createSpecs);

const InstanceType = "stream.standard.medium";

const operation = "Streaming:001";

const fleet = (properties) => ({
  type: "Fleet",
  properties: { InstanceType, ...properties },
});

describe("AppStreamPrices", () => {
  it("Fleet, for the instances which always run", () => {
    assertPriced({
      ...fleet({
        FleetType: "ALWAYS_ON",
        ComputeCapacity: { DesiredInstances: 2 },
      }),
      expected: [AppStreamInstance[InstanceType] * 730 * 2],
    });
  });

  it("has stopped instances when it is on demand", () => {
    assertPriced({
      ...fleet({
        FleetType: "ON_DEMAND",
        ComputeCapacity: { DesiredInstances: 2 },
      }),
      expected: [AppStreamStoppedInstance * 730 * 2],
    });
  });

  it("shares the instances between the sessions", () => {
    assertPriced({
      ...fleet({
        FleetType: "ALWAYS_ON",
        ComputeCapacity: { DesiredSessions: 10 },
        MaxSessionsPerInstance: 4,
      }),
      expected: [AppStreamInstance[InstanceType] * 730 * 3],
    });
  });

  it("has no instance to pay with none", () => {
    assertPriced({
      ...fleet({
        FleetType: "ALWAYS_ON",
        ComputeCapacity: { DesiredInstances: 0 },
      }),
      expected: [0],
    });
  });

  it("is free when it is elastic", () => {
    assertPriced({ ...fleet({ FleetType: "ELASTIC" }), expected: [] });
  });

  it("does not know the price without capacity", () => {
    assertMonthly({ ...fleet({ FleetType: "ALWAYS_ON" }), expected: [NaN] });
  });

  it("ImageBuilder", () => {
    assertPriced({
      type: "ImageBuilder",
      properties: { InstanceType },
      expected: [AppStreamInstance[InstanceType] * 730],
    });
  });

  it("has free resources", () =>
    pipe(
      [
        "AppBlock",
        "Application",
        "DirectoryConfig",
        "Entitlement",
        "Stack",
        "UsageReportSubscription",
        "User",
        "UserStackAssociation",
      ],
      forEach((type) => assertPriced({ type, expected: [] }))
    ));

  it("only takes the Windows instances", () => {
    assertPrices({
      priceLists,
      lines: [
        { usage: "EU-stream.standard.medium-fl", operation },
        { usage: "EU-stream.standard.medium-al-fl", operation, price: 9 },
        { usage: "EU-graphics-pro.4xlarge-ib", operation, price: 2 },
        { usage: "EU-GeneralPurpose.m7i-flex.large-fl", operation, price: 3 },
      ],
      expected: [
        { path: ["hour", "AppStreamInstance", InstanceType], price: 1 },
        {
          path: ["hour", "AppStreamInstance", "stream.graphics-pro.4xlarge"],
          price: 2,
        },
        {
          path: ["hour", "AppStreamInstance", "GeneralPurpose.m7i-flex.large"],
          price: 3,
        },
      ],
    });
  });
});
