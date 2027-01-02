import assert from "node:assert/strict";
import { createRequire } from "node:module";
import {
  all,
  applyTo,
  callProp,
  eq,
  find,
  get,
  join,
  keys,
  map,
  pipe,
  pluck,
  prepend,
  values,
} from "riocuru";
import { toPrices } from "../scripts/prices.js";

const require = createRequire(import.meta.url);

export const readPrices = (service) =>
  require(`../${service}/${service}Prices.json`)["us-east-1"];

const costOf =
  (createSpecs) =>
  ({
    type,
    properties = {},
    config = { region: "us-east-1" },
    dependencies = () => ({}),
  }) =>
    pipe(
      { config },
      createSpecs,
      find(eq(get("type"), type)),
      callProp("cost", { config, dependencies }),
      applyTo(properties)
    );

const assertMonthly =
  (createSpecs) =>
  ({ expected, ...input }) =>
    pipe(input, costOf(createSpecs), pluck("monthly"), (monthly) =>
      assert.deepEqual(monthly, expected, input.type)
    );

// Without any unknown price
const assertPriced =
  (createSpecs) =>
  ({ expected, ...input }) => {
    assert(expected.every(Number.isFinite), input.type);
    assertMonthly(createSpecs)({ expected, ...input });
  };

// The floating-point numbers are not exact
const round = map(callProp("toFixed", 9));

// When the resource is destroyed as soon as it is created
const assertMinimum =
  (createSpecs) =>
  ({ expected, ...input }) =>
    pipe(input, costOf(createSpecs), pluck("minimum"), round, (minimum) =>
      assert.deepEqual(minimum, round(expected), input.type)
    );

// What a resource costs, from the specs of its service: costAssertions(createSpecs)
export const costAssertions = all({
  assertMonthly,
  assertPriced,
  assertMinimum,
});

const HEADER =
  '"SKU","TermType","Unit","PricePerUnit","Currency","PriceDescription","Group","usageType","operation"';

const quote = (text) => `,"${text}"`;

const toHeader = pipe(values, map(quote), join(""), (names) => [
  `${HEADER}${names}`,
]);

// The group is empty, without quotes. The other columns are the ones of the price list.
const toLine =
  (columns) =>
  ({
    term = "OnDemand",
    unit = "Hrs",
    price = 1,
    usage,
    operation = "",
    ...others
  }) =>
    `"ABC","${term}","${unit}","${price}","USD","a ""quoted"", text",,"${usage}","${operation}"${pipe(
      columns,
      keys,
      map((name) => quote(others[name])),
      join("")
    )}`;

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

// The prices that a price list keeps from its lines
export const assertPrices = ({ priceLists: [priceList], lines, expected }) =>
  pipe(
    lines,
    map(toLine(priceList.columns ?? {})),
    prepend(toHeader(priceList.columns ?? {})),
    toPrices(priceList),
    assertEqual(expected)
  );
