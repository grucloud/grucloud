// What the resources cost: cost in their definition gives the items to pay, from their properties.
// The prices are in the files such as EC2/EC2Prices.json, which scripts/fetchPrices.js writes: no
// request is sent to AWS.
import assert from "node:assert";
import { createRequire } from "node:module";
import path from "node:path";
import {
  all,
  applyTo,
  assign,
  defaultsDeep,
  filterMap,
  flatMap,
  get,
  isEmpty,
  keys,
  map,
  or,
  pipe,
  reduce,
  size,
  switchCase,
  tap,
  uniq,
  values,
  when,
} from "riocuru";

const require = createRequire(import.meta.url);

const HOURS_PER_MONTH = 730;

const SECONDS_PER_HOUR = 3600;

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
    get("second"),
    ({ second, quantity = 1 }) =>
      pipe(
        prices,
        get([region, "second", ...second], NaN),
        (price) => price * SECONDS_PER_HOUR * HOURS_PER_MONTH * quantity
      ),
    ({ month, quantity = 1 }) =>
      pipe(
        prices,
        get([region, "month", ...month], NaN),
        (price) => price * quantity
      )
  );

// What AWS bills when the resource is destroyed at once: a full hour, unless its pricing page tells
// another minimum.
const toMinimum = ({ monthly, minimumSeconds = SECONDS_PER_HOUR }) =>
  (monthly / HOURS_PER_MONTH / SECONDS_PER_HOUR) * minimumSeconds;

// { name, second | hour | month: the path of the price, quantity, minimumSeconds }
const toItem = ({ prices, region }) =>
  pipe(
    assign({ monthly: toMonthly({ prices, region }) }),
    all({
      name: get("name"),
      monthly: get("monthly"),
      minimum: toMinimum,
    })
  );

// cost: cost.costOf((properties) => [item])
const createCostOf =
  (prices) =>
  (toItems) =>
  ({ config: { region } }) =>
    pipe(toItems, map(toItem({ prices, region })));

// When the items also depend on the dependencies: cost: cost.costWith((context) => (properties) => [item])
const createCostWith = (costOf) => (toItems) => (context) =>
  pipe(context, costOf(toItems(context)));

// What useResource and the default resources are on AWS, which only the plan knows: the code does not tell it, and
// their default properties are not the real ones.
const liveProperties = ({ findLive }) => findLive?.({});

const targetProperties = ({ findLive, getProperties }) => ({
  ...findLive?.({}),
  ...getProperties(),
});

// The properties of a dependency, or undefined when they are not known: with a name, it is not in the
// infrastructure code.
export const dependencyProperties = (name) =>
  pipe(
    get("dependencies"),
    applyTo(),
    get(name),
    switchCase(
      or(get("readOnly"), get("isDefault")),
      liveProperties,
      get("getProperties"),
      targetProperties,
      undefined
    )
  );

// For what is billed in each of the subnets
export const subnetCount = pipe(
  get("dependencies"),
  applyTo(),
  get("subnets"),
  switchCase(isEmpty, NaN, size)
);

// Never billed
export const free = () => () => [];

// AWS gives gp2 by default. Without size, for the volume of an image, the price is not known.
const volumeItem = ({ VolumeType = "gp2", size = NaN, count = 1 }) => ({
  name: "volume",
  month: ["Volume", VolumeType],
  quantity: size * count,
  minimumSeconds: 60,
});

// Without volume in the mappings, the image gives its own. The instance stores, and the devices which are disabled,
// are free.
const toVolumes = pipe(
  get("BlockDeviceMappings", []),
  filterMap(get("Ebs")),
  when(isEmpty, [{}])
);

// The volumes of an instance, or of a launch template, for each of the count instances
const attachedVolumeItems = ({ BlockDeviceMappings, count }) =>
  pipe(
    { BlockDeviceMappings },
    toVolumes,
    map(({ VolumeType, VolumeSize }) =>
      volumeItem({ VolumeType, size: VolumeSize, count })
    )
  );

// "EC2" => "EC2/EC2Prices.json"
const toPricesFile = (directory) =>
  path.join(directory, `${path.basename(directory)}Prices.json`);

const readPrices = pipe(toPricesFile, require);

// The regions of a file => the names of its prices: ["Instance", "Volume"]
const toNames = pipe(values, flatMap(values), flatMap(keys), uniq);

// Otherwise the price of a service hides the one of another.
const assertOwnNames = pipe(flatMap(toNames), (names) =>
  assert.deepEqual(names, uniq(names), "several services have the same price")
);

const mergePrices = pipe(
  tap(assertOwnNames),
  reduce((all, prices) => pipe(all, defaultsDeep(prices)), {})
);

// createCost(import.meta.dirname), in the Spec.js of a service which has prices: the functions
// that it gives to its resources, beside compare. The other directories are the ones of the
// services whose prices it also needs: an EMR cluster has EC2 instances.
export const createCost = (...directories) =>
  pipe(directories, map(readPrices), mergePrices, createCostOf, (costOf) => ({
    costOf,
    costWith: createCostWith(costOf),
    free,
    volumeItem,
    attachedVolumeItems,
  }));
