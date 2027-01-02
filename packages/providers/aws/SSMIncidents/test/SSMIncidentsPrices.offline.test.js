import { describe, it } from "node:test";
import { forEach, pipe } from "riocuru";
import { costAssertions, readPrices } from "../../test/costAssertions.js";
import createSpecs from "../SSMIncidentsSpec.js";

const { ResponsePlan } = readPrices("SSMIncidents").month;
const { assertPriced } = costAssertions(createSpecs);

describe("SSMIncidentsPrices", () => {
  it("ResponsePlan", () => {
    assertPriced({ type: "ResponsePlan", expected: [ResponsePlan] });
  });

  it("has free resources", () =>
    pipe(
      ["ReplicationSet"],
      forEach((type) => assertPriced({ type, expected: [] }))
    ));
});
