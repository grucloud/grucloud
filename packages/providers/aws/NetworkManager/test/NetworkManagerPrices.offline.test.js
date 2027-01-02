import { describe, it } from "node:test";
import { forEach, pipe } from "riocuru";
import { costAssertions, readPrices } from "../../test/costAssertions.js";
import createSpecs from "../NetworkManagerSpec.js";

const { CloudWanAttachment, CloudWanEdge } = readPrices("NetworkManager").hour;
const { assertPriced } = costAssertions(createSpecs);

const type = "CoreNetwork";

const EDGES = [{ location: "us-east-1" }, { location: "us-west-2" }];

describe("NetworkManagerPrices", () => {
  it("CoreNetwork, for each region of its policy", () => {
    assertPriced({
      type,
      properties: {
        PolicyDocument: {
          "core-network-configuration": { "edge-locations": EDGES },
        },
      },
      expected: [CloudWanEdge * 730 * 2],
    });
  });

  it("has no edge without policy", () => {
    assertPriced({ type, expected: [0] });
  });

  it("has the same price for the attachments", () =>
    pipe(
      ["SiteToSiteVpnAttachment", "VpcAttachment"],
      forEach((type) =>
        assertPriced({ type, expected: [CloudWanAttachment * 730] })
      )
    ));

  it("has free resources", () =>
    pipe(
      ["Device", "GlobalNetwork", "Link", "Site", "TransitGatewayRegistration"],
      forEach((type) => assertPriced({ type, expected: [] }))
    ));
});
