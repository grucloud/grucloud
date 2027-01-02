import { describe, it } from "node:test";
import { forEach, pipe } from "riocuru";
import { costAssertions, readPrices } from "../../test/costAssertions.js";
import createSpecs from "../StorageGatewaySpec.js";

const { FsxFileGateway } = readPrices("StorageGateway").hour;
const { assertPriced } = costAssertions(createSpecs);

describe("StorageGatewayPrices", () => {
  it("Gateway, when it is for the files of FSx", () => {
    assertPriced({
      type: "Gateway",
      properties: { GatewayType: "FILE_FSX_SMB" },
      expected: [FsxFileGateway * 730],
    });
  });

  it("has free resources", () =>
    pipe(
      ["Cache", "Gateway", "TapePool", "Volume"],
      forEach((type) => assertPriced({ type, expected: [] }))
    ));
});
