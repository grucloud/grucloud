// Writes the prices of the services which have price lists, such as EC2/EC2PriceLists.js, in
// EC2/EC2Prices.json: the on-demand prices that AwsCost.js reads, from the public price lists of AWS.
//
// pnpm run prices: all the services, us-east-1
// pnpm run prices KMS RDS eu-west-1: these services and regions, the other regions are kept
//
// To add a price: its path in the price lists of the service, then cost in the definition of the resource.
import assert from "node:assert/strict";
import { glob, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import {
  all,
  difference,
  eq,
  filter,
  filterOut,
  flatten,
  get,
  isEmpty,
  isObject,
  map,
  pipe,
  reduce,
  set,
  size,
  slice,
  sort,
  switchCase,
  tap,
  tryCatch,
  when,
} from "riocuru";
import { readPrices } from "./prices.js";

const PROVIDER = path.join(import.meta.dirname, "..");

const toPricesFile = (service) =>
  path.join(PROVIDER, service, `${service}Prices.json`);

const toPriceLists = (service) =>
  path.join(PROVIDER, service, `${service}PriceLists.js`);

// The same price can be there twice, but not two prices.
const assertSame = ({ path, price }) =>
  pipe(
    get(path),
    (known = price) => known,
    (known) => assert.equal(known, price, path.join(" "))
  );

const addPrice = (prices, item) =>
  pipe(prices, tap(assertSame(item)), set(item.path, item.price));

const sortKeys = (prices) =>
  pipe(
    prices,
    map(when(isObject, sortKeys)),
    Object.entries,
    sort(([a], [b]) => a.localeCompare(b, "en", { numeric: true })),
    Object.fromEntries
  );

// A price list can have its own region, when its prices are the same everywhere.
const fetchPriceList =
  ({ region: wanted }) =>
  ({ region = wanted, ...priceList }) =>
    pipe(
      priceList,
      tap(({ offer }) => console.log(`${region}: ${offer}`)),
      readPrices({ region }),
      tap((prices) => assert(size(prices), `no price in ${region}`))
    );

// One price list at a time: the one of EC2 already uses several connections.
const fetchRegion = (priceLists) => (region) =>
  pipe(
    priceLists,
    map.series(fetchPriceList({ region })),
    flatten,
    reduce(addPrice, {}),
    (prices) => [region, prices]
  );

const readText = (file) => readFile(file, "utf8");

// A new service has no prices.
const readSaved = pipe(
  tryCatch(
    readText,
    switchCase(eq(get("code"), "ENOENT"), "{}", (error) =>
      Promise.reject(error)
    )
  ),
  JSON.parse
);

const save = (service) => (regions) =>
  pipe(
    service,
    toPricesFile,
    readSaved,
    (prices) => ({ ...prices, ...Object.fromEntries(regions) }),
    sortKeys,
    (prices) =>
      writeFile(toPricesFile(service), `${JSON.stringify(prices, null, 2)}\n`)
  );

const fetchService =
  ({ regions }) =>
  (service) =>
    pipe(
      import(toPriceLists(service)),
      ({ default: priceLists }) =>
        pipe(regions, map.series(fetchRegion(priceLists))),
      save(service)
    );

const findServices = pipe(
  () => glob("*/*PriceLists.js", { cwd: PROVIDER }),
  Array.fromAsync,
  map(path.dirname),
  sort()
);

const isRegion = (text) => /^[a-z]{2}(-[a-z]+)+-\d$/.test(text);

const assertServices = ({ services, known }) =>
  assert.deepEqual(
    pipe(services, difference(known)),
    [],
    "neither a region, nor a service with price lists"
  );

pipe(
  process.argv,
  slice(2),
  all({
    regions: pipe(filter(isRegion), when(isEmpty, ["us-east-1"])),
    services: filterOut(isRegion),
    known: findServices,
  }),
  tap(assertServices),
  ({ regions, services, known }) =>
    pipe(services, when(isEmpty, known), map.series(fetchService({ regions })))
);
