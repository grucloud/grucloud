import { describe, it } from "node:test";
import { forEach, pipe } from "riocuru";
import {
  assertPrices,
  costAssertions,
  readPrices,
} from "../../test/costAssertions.js";
import priceLists from "../Route53PriceLists.js";
import createSpecs from "../Route53Spec.js";

const { month } = readPrices("Route53");
const { assertMinimum, assertPriced } = costAssertions(createSpecs);

const healthCheck = (HealthCheckConfig) => ({
  type: "HealthCheck",
  properties: { HealthCheckConfig },
});

const unit = "Mo";

describe("Route53Prices", () => {
  it("HostedZone", () => {
    assertPriced({ type: "HostedZone", expected: [month.HostedZone] });
  });

  it("does not bill a zone which is deleted at once", () => {
    assertMinimum({ type: "HostedZone", expected: [0] });
  });

  it("HealthCheck", () => {
    assertPriced({
      ...healthCheck({ Type: "HTTP", RequestInterval: 30 }),
      expected: [month.HealthCheck.Other],
    });
  });

  it("HealthCheck, with each of its options", () => {
    assertPriced({
      ...healthCheck({ Type: "HTTPS", MeasureLatency: false }),
      expected: [month.HealthCheck.Other, month.HealthCheckOption.Other],
    });
    assertPriced({
      ...healthCheck({
        Type: "HTTPS_STR_MATCH",
        MeasureLatency: true,
        RequestInterval: 10,
      }),
      expected: [month.HealthCheck.Other, month.HealthCheckOption.Other * 4],
    });
  });

  it("has the price of AWS for the checks without endpoint", () =>
    pipe(
      ["CALCULATED", "CLOUDWATCH_METRIC"],
      forEach((Type) =>
        assertPriced({
          ...healthCheck({ Type }),
          expected: [month.HealthCheck.AWS],
        })
      )
    ));

  it("is free for a routing control", () => {
    assertPriced({
      ...healthCheck({ Type: "RECOVERY_CONTROL" }),
      expected: [],
    });
  });

  it("TrafficPolicyInstance", () => {
    assertPriced({
      type: "TrafficPolicyInstance",
      expected: [month.TrafficPolicyInstance],
    });
  });

  it("has free resources", () =>
    pipe(
      [
        "CidrCollection",
        "DelegationSet",
        "DNSSEC",
        "KeySigningKey",
        "QueryLog",
        "Record",
        "TrafficPolicy",
        "VpcAssociationAuthorization",
        "ZoneVpcAssociation",
      ],
      forEach((type) => assertPriced({ type, expected: [] }))
    ));

  it("takes the first zones, and not the free health checks", () => {
    assertPrices({
      priceLists,
      lines: [
        { usage: "HostedZone", unit: "HostedZone", from: "25", price: 9 },
        { usage: "HostedZone", unit: "HostedZone", from: "0" },
        { usage: "Health-Check-AWS", unit, from: "0", price: 0 },
        { usage: "Health-Check-AWS", unit, from: "50", price: 2 },
        { usage: "Health-Check-Option-Non-AWS", unit, from: "0", price: 3 },
      ],
      expected: [
        { path: ["month", "HostedZone"], price: 1 },
        { path: ["month", "HealthCheck", "AWS"], price: 2 },
        { path: ["month", "HealthCheckOption", "Other"], price: 3 },
      ],
    });
  });
});
