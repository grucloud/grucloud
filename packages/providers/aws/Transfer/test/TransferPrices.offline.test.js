import { describe, it } from "node:test";
import { forEach, pipe } from "riocuru";
import {
  assertPrices,
  costAssertions,
  readPrices,
} from "../../test/costAssertions.js";
import createSpecs from "../TransferSpec.js";
import priceLists from "../TransferPriceLists.js";

const { AS2, FTPS, SFTP } = readPrices("Transfer").hour;
const { assertMinimum, assertPriced } = costAssertions(createSpecs);

const type = "Server";

describe("TransferPrices", () => {
  it("each protocol of the server", () => {
    assertPriced({
      type,
      properties: { Domain: "EFS", Protocols: ["SFTP", "FTPS"] },
      expected: [SFTP.EFS * 730, FTPS.EFS * 730],
    });
    assertPriced({
      type,
      properties: { Domain: "S3", Protocols: ["AS2"] },
      expected: [AS2.S3 * 730],
    });
  });

  it("SFTP on S3 by default, billed for 1 hour at least", () => {
    assertPriced({ type, properties: {}, expected: [SFTP.S3 * 730] });
    assertMinimum({ type, properties: {}, expected: [SFTP.S3] });
  });

  it("has free users, accesses and workflows", () =>
    pipe(
      ["Access", "User", "Workflow"],
      forEach((type) => assertPriced({ type, expected: [] }))
    ));

  it("only takes the hours of the protocols", () => {
    assertPrices({
      priceLists,
      lines: [
        {
          usage: "USE1-ProtocolHours",
          operation: "SFTP:EFS",
          unit: "Hourly",
        },
        {
          usage: "USE1-WebAppHours",
          operation: "HTTPS:S3",
          unit: "Hourly",
          price: 2,
        },
      ],
      expected: [{ path: ["hour", "SFTP", "EFS"], price: 1 }],
    });
  });
});
