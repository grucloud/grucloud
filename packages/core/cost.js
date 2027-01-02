// What the resources cost, from the cost of their definition: cost({ config })(properties)
// is undefined when it is not known, [] when the resource is free, or its items:
// { name, monthly, minimum }, in USD, or NaN when it is not known. minimum is what is billed when
// the resource is destroyed as soon as it is created.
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

const sumOf = (field) => pipe(filter(isPriced), sumBy(get(field)));

const toPaid = all({
  resource: get("resource"),
  monthly: pipe(get("cost"), sumOf("monthly")),
  minimum: pipe(get("cost"), sumOf("minimum")),
  missing: pipe(get("cost"), filterOut(isPriced), pluck("name")),
});

// Not declared, or without any price
const isUnknown = pipe(get("cost"), or(isNil, and(isNotEmpty, none(isPriced))));

const isFree = pipe(get("cost"), and(Array.isArray, isEmpty));

const sumOfAll = (field) =>
  pipe(filterOut(isUnknown), flatMap(get("cost")), sumOf(field));

// [{ resource, cost }] => { paid, free, unknown, total, minimum }, where total is the sum of the known
// prices per month
export const toCosts = all({
  paid: pipe(filterOut(or(isUnknown, isFree)), map(toPaid)),
  free: pipe(filter(isFree), pluck("resource")),
  unknown: pipe(filter(isUnknown), pluck("resource")),
  total: sumOfAll("monthly"),
  minimum: sumOfAll("minimum"),
});
