import { describe, it } from "node:test";
import { forEach, pipe } from "riocuru";
import {
  assertPrices,
  costAssertions,
  readPrices,
} from "../../test/costAssertions.js";
import priceLists from "../ACMPCAPriceLists.js";
import createSpecs from "../ACMPCASpec.js";

const { CertificateAuthority } = readPrices("ACMPCA").month;
const { assertMinimum, assertPriced } = costAssertions(createSpecs);

const unit = "CertificateAuthorities";

const authority = (UsageMode) => ({
  type: "CertificateAuthority",
  properties: { UsageMode },
});

describe("ACMPCAPrices", () => {
  it("CertificateAuthority, by its mode", () =>
    pipe(
      ["GENERAL_PURPOSE", "SHORT_LIVED_CERTIFICATE"],
      forEach((mode) =>
        assertPriced({
          ...authority(mode),
          expected: [CertificateAuthority[mode]],
        })
      )
    ));

  it("is a general purpose one by default", () => {
    assertPriced({
      ...authority(undefined),
      expected: [CertificateAuthority.GENERAL_PURPOSE],
    });
  });

  it("is prorated when it is deleted", () => {
    assertMinimum({
      ...authority("GENERAL_PURPOSE"),
      expected: [CertificateAuthority.GENERAL_PURPOSE / 730],
    });
  });

  it("the permissions and the policies are free", () =>
    pipe(
      ["Permission", "Policy"],
      forEach((type) => assertPriced({ type, expected: [] }))
    ));

  it("does not take the trial for the price", () => {
    assertPrices({
      priceLists,
      lines: [
        { usage: "EU-PaidPrivateCA", unit },
        { usage: "EU-FreePrivateCA", unit, price: 0 },
        { usage: "EU-ShortLivedCertificatePrivateCA", unit, price: 2 },
      ],
      expected: [
        {
          path: ["month", "CertificateAuthority", "GENERAL_PURPOSE"],
          price: 1,
        },
        {
          path: ["month", "CertificateAuthority", "SHORT_LIVED_CERTIFICATE"],
          price: 2,
        },
      ],
    });
  });
});
