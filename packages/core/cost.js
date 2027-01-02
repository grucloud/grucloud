// What the resources cost, from the cost of their definition: cost({ config })(properties)
// is undefined when it is not known, [] when the resource is free, or its items:
// { name, monthly }, where monthly is in USD, or NaN when it is not known
import {
  all,
  and,
  filter,
  filterOut,
  flatMap,
  get,
  isEmpty,
  isNil,
  isNotEmpty,
  none,
  or,
  pipe,
  pluck,
  map,
  sumBy,
} from "riocuru";

const isPriced = ({ monthly }) => Number.isFinite(monthly);

const toMonthly = pipe(filter(isPriced), sumBy(get("monthly")));

const toPaid = all({
  resource: get("resource"),
  monthly: pipe(get("cost"), toMonthly),
  missing: pipe(get("cost"), filterOut(isPriced), pluck("name")),
});

// Not declared, or without any price
const isUnknown = pipe(get("cost"), or(isNil, and(isNotEmpty, none(isPriced))));

const isFree = pipe(get("cost"), and(Array.isArray, isEmpty));

// [{ resource, cost }] => { paid, free, unknown, total }, where total is the sum of the known prices
export const toCosts = all({
  paid: pipe(filterOut(or(isUnknown, isFree)), map(toPaid)),
  free: pipe(filter(isFree), pluck("resource")),
  unknown: pipe(filter(isUnknown), pluck("resource")),
  total: pipe(filterOut(isUnknown), flatMap(get("cost")), toMonthly),
});
