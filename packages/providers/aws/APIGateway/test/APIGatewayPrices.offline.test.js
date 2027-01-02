import { describe, it } from "node:test";
import { forEach, pipe } from "riocuru";
import {
  assertPrices,
  costAssertions,
  readPrices,
} from "../../test/costAssertions.js";
import priceLists from "../APIGatewayPriceLists.js";
import createSpecs from "../ApiGatewaySpec.js";

const { ApiGatewayCache } = readPrices("APIGateway").hour;
const { assertPriced } = costAssertions(createSpecs);

const type = "Stage";

describe("APIGatewayPrices", () => {
  it("Stage, for its cache", () => {
    assertPriced({
      type,
      properties: { cacheClusterEnabled: true, cacheClusterSize: "6.1" },
      expected: [ApiGatewayCache["6.1"] * 730],
    });
  });

  it("has the smallest cache without size", () => {
    assertPriced({
      type,
      properties: { cacheClusterEnabled: true },
      expected: [ApiGatewayCache["0.5"] * 730],
    });
  });

  it("is free without cache", () => {
    assertPriced({
      type,
      properties: { cacheClusterEnabled: false, cacheClusterSize: "6.1" },
      expected: [],
    });
  });

  it("has free resources", () =>
    pipe(
      [
        "Account",
        "ApiKey",
        "Authorizer",
        "ClientCertificate",
        "RequestValidator",
        "RestApi",
        "RestApiPolicy",
        "UsagePlan",
        "UsagePlanKey",
      ],
      forEach((type) => assertPriced({ type, expected: [] }))
    ));

  it("names the sizes as AWS does in the resources", () => {
    assertPrices({
      priceLists,
      lines: [
        { usage: "EU-ApiGatewayCacheUsage:1.55GB", unit: "Hrs" },
        { usage: "EU-ApiGatewayCacheUsage:237GB", unit: "Hrs", price: 2 },
        { usage: "EU-ApiGatewayRequest", unit: "Requests", price: 3 },
      ],
      expected: [
        { path: ["hour", "ApiGatewayCache", "1.6"], price: 1 },
        { path: ["hour", "ApiGatewayCache", "237"], price: 2 },
      ],
    });
  });
});
