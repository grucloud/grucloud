import { describe, it } from "node:test";
import { forEach, pipe } from "riocuru";
import { costAssertions, readPrices } from "../../test/costAssertions.js";
import createSpecs from "../EFSSpec.js";

const { EfsThroughput } = readPrices("EFS").month;
const { assertPriced } = costAssertions(createSpecs);

const type = "FileSystem";

describe("EFSPrices", () => {
  it("FileSystem, for its provisioned throughput", () => {
    assertPriced({
      type,
      properties: {
        ThroughputMode: "provisioned",
        ProvisionedThroughputInMibps: 10,
      },
      expected: [EfsThroughput * 10],
    });
    assertPriced({
      type,
      properties: { ThroughputMode: "elastic" },
      expected: [],
    });
    assertPriced({ type, expected: [] });
  });

  it("has free resources", () =>
    pipe(
      ["AccessPoint", "FileSystemPolicy", "MountTarget"],
      forEach((type) => assertPriced({ type, expected: [] }))
    ));
});
