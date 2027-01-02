import { describe, it } from "node:test";
import { forEach, pipe } from "riocuru";
import { costAssertions, readPrices } from "../../test/costAssertions.js";
import createSpecs from "../GlueSpec.js";

const { GlueDevEndpoint } = readPrices("Glue").hour;
const { assertMinimum, assertMonthly, assertPriced } =
  costAssertions(createSpecs);

const type = "DevEndpoint";

describe("GluePrices", () => {
  it("DevEndpoint, for its processing units", () => {
    assertPriced({ type, expected: [GlueDevEndpoint * 730 * 5] });
    assertPriced({
      type,
      properties: { NumberOfNodes: 2 },
      expected: [GlueDevEndpoint * 730 * 2],
    });
    assertPriced({
      type,
      properties: { NumberOfWorkers: 3, WorkerType: "G.2X" },
      expected: [GlueDevEndpoint * 730 * 6],
    });
  });

  it("is billed for 10 minutes at least", () => {
    assertMinimum({
      type,
      properties: { NumberOfNodes: 6 },
      expected: [GlueDevEndpoint],
    });
  });

  it("does not know how long the scheduled runs are", () => {
    assertMonthly({
      type: "Crawler",
      properties: { Schedule: "cron(0 1 * * ? *)" },
      expected: [NaN],
    });
    assertMonthly({
      type: "Trigger",
      properties: { Type: "SCHEDULED" },
      expected: [NaN],
    });
  });

  it("has free resources", () =>
    pipe(
      [
        "Classifier",
        "Connection",
        "Crawler",
        "Database",
        "Job",
        "MLTransform",
        "Partition",
        "Registry",
        "ResourcePolicy",
        "Schema",
        "SecurityConfiguration",
        "Table",
        "Trigger",
        "UserDefinedFunction",
        "Workflow",
      ],
      forEach((type) => assertPriced({ type, expected: [] }))
    ));
});
