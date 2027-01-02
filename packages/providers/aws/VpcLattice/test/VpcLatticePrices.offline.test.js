import { describe, it } from "node:test";
import { forEach, pipe } from "riocuru";
import { costAssertions, readPrices } from "../../test/costAssertions.js";
import createSpecs from "../VpcLatticeSpec.js";

const { VpcLatticeService } = readPrices("VpcLattice").hour;
const { assertPriced } = costAssertions(createSpecs);

describe("VpcLatticePrices", () => {
  it("Service", () => {
    assertPriced({ type: "Service", expected: [VpcLatticeService * 730] });
  });

  it("has free resources", () =>
    pipe(
      [
        "AccessLogSubscription",
        "AuthPolicy",
        "Listener",
        "ResourcePolicy",
        "Rule",
        "ServiceNetwork",
        "ServiceNetworkServiceAssociation",
        "ServiceNetworkVpcAssociation",
        "TargetGroup",
      ],
      forEach((type) => assertPriced({ type, expected: [] }))
    ));
});
