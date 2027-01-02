import { describe, it } from "node:test";
import {
  assertPrices,
  costAssertions,
  readPrices,
} from "../../test/costAssertions.js";
import createSpecs from "../CloudHSMV2Spec.js";
import priceLists from "../CloudHSMV2PriceLists.js";

const { hour } = readPrices("CloudHSMV2");
const { assertMinimum, assertMonthly, assertPriced } =
  costAssertions(createSpecs);

const hsm = (properties) => ({
  type: "Hsm",
  dependencies: () => ({
    cluster: { findLive: () => undefined, getProperties: () => properties },
  }),
});

// With useResource, getProperties gives the default ones
const existing = (live) => ({
  type: "Hsm",
  dependencies: () => ({
    cluster: {
      readOnly: true,
      findLive: () => live,
      getProperties: () => ({ HsmType: "hsm2m.medium" }),
    },
  }),
});

describe("CloudHSMV2Prices", () => {
  it("a module by the type of its cluster", () => {
    assertPriced({
      ...hsm({ HsmType: "hsm1.medium" }),
      expected: [hour["hsm1.medium"] * 730],
    });
    assertPriced({
      ...hsm({ Mode: "FIPS" }),
      expected: [hour["hsm2m.medium"] * 730],
    });
  });

  it("is billed for 1 hour at least", () => {
    assertMinimum({ ...hsm({}), expected: [hour["hsm2m.medium"]] });
  });

  it("does not know the type without the cluster", () => {
    assertMonthly({
      type: "Hsm",
      dependencies: () => ({ cluster: "not-in-the-code" }),
      expected: [NaN],
    });
  });

  it("only knows an existing cluster from AWS", () => {
    assertPriced({
      ...existing({ HsmType: "hsm1.medium" }),
      expected: [hour["hsm1.medium"] * 730],
    });
    assertMonthly({ ...existing(undefined), expected: [NaN] });
  });

  it("has a free cluster", () => {
    assertPriced({ type: "Cluster", expected: [] });
  });

  it("does not take the prices of the former service", () => {
    assertPrices({
      priceLists,
      lines: [
        { usage: "USE1-CloudHSMv2Usage-hsm2m.m", unit: "hours" },
        { usage: "USE1-CloudHSMUsage", unit: "hours", price: 2 },
        { usage: "USE1-CloudHSMUpfront", unit: "HSM", price: 5000 },
      ],
      expected: [{ path: ["hour", "hsm2m.medium"], price: 1 }],
    });
  });
});
