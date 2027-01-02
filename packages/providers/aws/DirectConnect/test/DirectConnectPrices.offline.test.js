import { describe, it } from "node:test";
import { forEach, pipe } from "riocuru";
import {
  assertPrices,
  costAssertions,
  readPrices,
} from "../../test/costAssertions.js";
import priceLists from "../DirectConnectPriceLists.js";
import createSpecs from "../DirectConnectSpec.js";

const { hour } = readPrices("DirectConnect");
const { assertMinimum, assertMonthly, assertPriced } =
  costAssertions(createSpecs);

const PORT = hour.Port.PayAsYouGo["10Gbps"];

const lag = ({ connections, ...properties }) => ({
  type: "Lag",
  properties: { connectionsBandwidth: "10Gbps", ...properties },
  dependencies: () => ({ connections }),
});

describe("DirectConnectPrices", () => {
  it("a connection by its bandwidth", () => {
    assertPriced({
      type: "Connection",
      properties: { bandwidth: "10Gbps" },
      expected: [PORT * 730],
    });
    // A hosted one, which AWS does not let create
    assertMonthly({
      type: "Connection",
      properties: { bandwidth: "50Mbps" },
      expected: [NaN],
    });
  });

  it("a connection with a flat rate", () =>
    pipe(
      ["FlatRateTier1", "PortPairFlatRateTier1"],
      forEach((billingMode) =>
        assertPriced({
          type: "Connection",
          properties: { bandwidth: "10Gbps", billingMode },
          expected: [hour.Port[billingMode]["10Gbps"] * 730],
        })
      )
    ));

  it("is not billed until the port is active", () => {
    assertMinimum({
      type: "Connection",
      properties: { bandwidth: "10Gbps" },
      expected: [0],
    });
  });

  it("a LAG for the connections which are not in the code", () => {
    assertPriced({
      ...lag({ numberOfConnections: 1, connections: ["one"] }),
      expected: [],
    });
    assertPriced({
      ...lag({ numberOfConnections: 3, connections: ["one"] }),
      expected: [PORT * 730 * 2],
    });
    assertPriced({
      ...lag({ numberOfConnections: 1, connections: ["one", "two"] }),
      expected: [],
    });
    assertMonthly({ ...lag({ connections: ["one"] }), expected: [NaN] });
  });

  it("a virtual interface with SiteLink", () => {
    assertPriced({
      type: "VirtualInterface",
      properties: { enableSiteLink: true },
      expected: [hour.SiteLink * 730],
    });
    assertPriced({
      type: "VirtualInterface",
      properties: { enableSiteLink: false },
      expected: [],
    });
  });

  it("has free resources", () =>
    pipe(
      ["BGPPeer", "ConnectionAssociation", "Gateway", "MacSecKeyAssociation"],
      forEach((type) => assertPriced({ type, expected: [] }))
    ));

  it("only takes the prices of the dedicated ports and of SiteLink", () => {
    assertPrices({
      priceLists,
      lines: [
        { usage: "USE1-165HS-PortUsage:10G", unit: "hours" },
        { usage: "USE1-165HS-HCPortUsage:10G", unit: "hours", price: 2 },
        { usage: "USE1-165HS-FlatRatePortUsage:10G-Tier2", unit: "Hours" },
        { usage: "USE1-165HS-FlatRatePortUsage:10G-Pair-Tier2", unit: "hours" },
        { usage: "USE1-165HS-SiteLinkVifHour", unit: "hours" },
      ],
      expected: [
        { path: ["hour", "Port", "PayAsYouGo", "10Gbps"], price: 1 },
        { path: ["hour", "Port", "FlatRateTier2", "10Gbps"], price: 1 },
        { path: ["hour", "Port", "PortPairFlatRateTier2", "10Gbps"], price: 1 },
        { path: ["hour", "SiteLink"], price: 1 },
      ],
    });
  });
});
