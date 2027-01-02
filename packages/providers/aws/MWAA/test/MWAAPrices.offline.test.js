import { describe, it } from "node:test";
import {
  assertPrices,
  costAssertions,
  readPrices,
} from "../../test/costAssertions.js";
import createSpecs from "../MWAASpec.js";
import priceLists from "../MWAAPriceLists.js";

const { hour } = readPrices("MWAA");
const { assertMonthly, assertPriced, assertMinimum } =
  costAssertions(createSpecs);

const type = "Environment";

describe("MWAAPrices", () => {
  it("bills by the second", () => {
    assertMinimum({ type, expected: [hour.Environment["mw1.small"] / 3600] });
  });

  it("Environment with what its price includes", () => {
    assertPriced({
      type,
      properties: {
        EnvironmentClass: "mw1.large",
        MinWorkers: 1,
        Schedulers: 2,
        MinWebservers: 2,
      },
      expected: [hour.Environment["mw1.large"] * 730],
    });
    assertPriced({ type, expected: [hour.Environment["mw1.small"] * 730] });
    assertPriced({
      type,
      properties: { EnvironmentClass: "mw1.micro", Schedulers: 1 },
      expected: [hour.Environment["mw1.micro"] * 730],
    });
  });

  it("adds the workers, the schedulers and the web servers", () => {
    assertPriced({
      type,
      properties: {
        EnvironmentClass: "mw1.medium",
        MinWorkers: 4,
        MaxWorkers: 10,
        Schedulers: 3,
        MinWebservers: 4,
      },
      expected: [
        hour.Environment["mw1.medium"] * 730,
        hour.Worker["mw1.medium"] * 730 * 3,
        hour.Scheduler["mw1.medium"] * 730,
        hour.WebServer["mw1.medium"] * 730 * 2,
      ],
    });
  });

  it("does not know the price of another class", () => {
    assertMonthly({
      type,
      properties: { EnvironmentClass: "mw9.small" },
      expected: [NaN],
    });
  });

  it("does not take the storage nor the serverless tasks", () => {
    assertPrices({
      priceLists,
      lines: [
        { usage: "USE1-Airflow-2XLargeWorker" },
        { usage: "USE1-Airflow-StandardDatabaseStorage" },
        { usage: "USE1-MWAA-Serverless-AWSManaged" },
      ],
      expected: [{ path: ["hour", "Worker", "mw1.2xlarge"], price: 1 }],
    });
  });
});
