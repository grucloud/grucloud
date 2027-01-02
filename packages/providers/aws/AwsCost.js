// What the resources cost: cost in their definition gives the items to pay, from their properties.
// The prices are in the files such as EC2/EC2Prices.json, which scripts/fetchPrices.js writes: no
// request is sent to AWS.
import { createRequire } from "node:module";
import path from "node:path";
import { all, get, map, pipe, switchCase } from "riocuru";

const require = createRequire(import.meta.url);

const HOURS_PER_MONTH = 730;

// NaN when the price, or the quantity, is not known
const toMonthly = ({ prices, region }) =>
  switchCase(
    get("hour"),
    ({ hour, quantity = 1 }) =>
      pipe(
        prices,
        get([region, "hour", ...hour], NaN),
        (price) => price * HOURS_PER_MONTH * quantity
      ),
    ({ month, quantity = 1 }) =>
      pipe(
        prices,
        get([region, "month", ...month], NaN),
        (price) => price * quantity
      )
  );

// { name, hour | month: the path of the price, quantity }
const toItem = ({ prices, region }) =>
  all({
    name: get("name"),
    monthly: toMonthly({ prices, region }),
  });

// cost: cost.costOf((properties) => [item])
const createCostOf =
  (prices) =>
  (toItems) =>
  ({ config: { region } }) =>
    pipe(toItems, map(toItem({ prices, region })));

// Never billed
export const free = () => () => [];

// AWS gives gp2 by default. Without size, for the volume of an image, the price is not known.
const volumeItem = ({ VolumeType = "gp2", size = NaN, count = 1 }) => ({
  name: "volume",
  month: ["Volume", VolumeType],
  quantity: size * count,
});

// "EC2" => "EC2/EC2Prices.json"
const toPricesFile = (directory) =>
  path.join(directory, `${path.basename(directory)}Prices.json`);

// createCost(import.meta.dirname), in the Spec.js of a service which has prices: the functions
// that it gives to its resources, beside compare
export const createCost = (directory) => ({
  costOf: pipe(directory, toPricesFile, require, createCostOf),
  free,
  volumeItem,
});
