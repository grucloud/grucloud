import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { createCost } from "../../AwsCost.js";
import { DirectConnectBGPPeer } from "../DirectConnectBGPPeer.js";

const findName = DirectConnectBGPPeer({
  compare: () => () => ({}),
  cost: createCost(),
}).findName();

describe("DirectConnectBGPPeer", () => {
  it("is named after its asn", () => {
    assert.equal(findName({ asn: 65001 }), "asn::65001");
  });
  it("needs an asn", () => {
    assert.throws(() => findName({}), /BGPPeer has no asn/);
  });
});
