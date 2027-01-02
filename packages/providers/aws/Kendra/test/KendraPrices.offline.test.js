import { describe, it } from "node:test";
import { forEach, pipe } from "riocuru";
import {
  assertPrices,
  costAssertions,
  readPrices,
} from "../../test/costAssertions.js";
import createSpecs from "../KendraSpec.js";
import priceLists from "../KendraPriceLists.js";

const { hour, month } = readPrices("Kendra");
const { assertMinimum, assertMonthly, assertPriced } =
  costAssertions(createSpecs);

const index = (Edition) => ({
  findLive: () => undefined,
  getProperties: () => ({ Name: "my-index", Edition }),
});

const dataSource = ({ Edition, ...properties }) => ({
  type: "DataSource",
  properties,
  dependencies: () => ({ index: index(Edition) }),
});

const connector = dataSource({ Edition: "GEN_AI_ENTERPRISE_EDITION" });

const developer = {
  CapacityUnits: { QueryCapacityUnits: 0, StorageCapacityUnits: 0 },
  Edition: "DEVELOPER_EDITION",
};

describe("KendraPrices", () => {
  it("an index by its edition, Enterprise by default", () => {
    assertPriced({
      type: "Index",
      properties: developer,
      expected: [hour.DEVELOPER_EDITION.Index * 730],
    });
    assertPriced({
      type: "Index",
      properties: { Name: "my-index" },
      expected: [hour.ENTERPRISE_EDITION.Index * 730],
    });
  });

  // The second example of https://aws.amazon.com/kendra/pricing
  it("the additional units", () => {
    assertPriced({
      type: "Index",
      properties: {
        CapacityUnits: { QueryCapacityUnits: 2, StorageCapacityUnits: 9 },
        Edition: "GEN_AI_ENTERPRISE_EDITION",
      },
      expected: [
        hour.GEN_AI_ENTERPRISE_EDITION.Index * 730,
        hour.GEN_AI_ENTERPRISE_EDITION.Query * 730 * 2,
        hour.GEN_AI_ENTERPRISE_EDITION.Storage * 730 * 9,
      ],
    });
  });

  it("an index is billed for 1 hour at least", () => {
    assertMinimum({
      type: "Index",
      properties: developer,
      expected: [hour.DEVELOPER_EDITION.Index],
    });
  });

  it("the connectors of a GenAI index are billed for the whole month", () => {
    assertPriced({ ...connector, expected: [month.Connector] });
    assertMinimum({ ...connector, expected: [month.Connector] });
  });

  it("another data source costs when it runs", () => {
    assertPriced({
      ...dataSource({ Edition: "DEVELOPER_EDITION" }),
      expected: [],
    });
    assertMonthly({
      ...dataSource({
        Edition: "ENTERPRISE_EDITION",
        Schedule: "cron(0 1 * * ? *)",
      }),
      expected: [NaN],
    });
  });

  it("does not know a data source without the edition of its index", () => {
    assertMonthly({
      type: "DataSource",
      dependencies: () => ({ index: "not-in-the-code" }),
      expected: [NaN],
    });
  });

  it("does not know one of an existing index without AWS", () => {
    assertMonthly({
      type: "DataSource",
      dependencies: () => ({
        index: { ...index(), readOnly: true },
      }),
      expected: [NaN],
    });
  });

  it("has free resources", () =>
    pipe(
      ["Experience", "Faq", "QuerySuggestionsBlockList", "Thesaurus"],
      forEach((type) => assertPriced({ type, expected: [] }))
    ));

  it("does not take the former prices", () => {
    assertPrices({
      priceLists,
      lines: [
        { usage: "USE1-Kendra-Enterprise-Edition", unit: "hours" },
        { usage: "USE1-KendraEnterpriseEdition", unit: "hours", price: 7 },
      ],
      expected: [{ path: ["hour", "ENTERPRISE_EDITION", "Index"], price: 1 }],
    });
  });
});
