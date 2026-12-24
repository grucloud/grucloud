import {
  all,
  and,
  assign,
  eq,
  filter,
  filterOut,
  get,
  isEmpty,
  isFunction,
  isObject,
  keys,
  map,
  not,
  or,
  pipe,
  switchCase,
} from "riocuru";

const noChange = () => ({});

const isDate = (value) => value instanceof Date;

// Objects and arrays are compared key by key.
const isNested = and(isObject, not(isFunction));

// Counts the keys: isEmpty({ size: 0 }) is true.
const isEmptyObject = and(isNested, pipe(keys, isEmpty));

const bothNested = and(pipe(get("from"), isNested), pipe(get("to"), isNested));

// One { key, isNew, sides } per key of `to`
const children = ({ from, to }) =>
  pipe(
    to,
    keys,
    map((key) => ({
      key,
      isNew: !Object.hasOwn(from, key),
      sides: { from: from[key], to: to[key] },
    }))
  );

const toObject = pipe(
  map(({ key, change }) => [key, change]),
  Object.fromEntries
);

// The keys of `to` that `from` does not have, at any depth
const newKeys = (change) =>
  switchCase(
    bothNested,
    pipe(
      children,
      map(assign({ change })),
      filter(or(get("isNew"), pipe(get("change"), not(isEmptyObject)))),
      toObject
    ),
    noChange
  );

// The recursive calls stay in arrows: these functions do not exist yet while they are being built.
const added = newKeys(
  switchCase(get("isNew"), get("sides.to"), (child) => added(child.sides))
);

const deletedFrom = newKeys(
  switchCase(get("isNew"), undefined, (child) => deletedFrom(child.sides))
);

const deleted = pipe(all({ from: get("to"), to: get("from") }), deletedFrom);

// An object or array that has been emptied has no key left to report: show it as {}.
const isEmptied = and(
  pipe(get("sides.from"), not(isEmptyObject)),
  pipe(get("sides.to"), isEmptyObject)
);

const isUpdated = or(
  pipe(get("change"), or(not(isEmptyObject), isDate)),
  isEmptied
);

const updated = switchCase(
  eq(get("from"), get("to")),
  noChange,
  or(not(bothNested), pipe(get("from"), isDate), pipe(get("to"), isDate)),
  get("to"),
  pipe(
    children,
    filterOut(get("isNew")),
    map(assign({ change: (child) => updated(child.sides) })),
    filter(isUpdated),
    toObject
  )
);

// deepDiff({ from: get("live"), to: get("target") })({ live, target }) => { added, deleted, updated }
// As in all, a function selects its side from the input and any other value is used as is.
export const deepDiff = ({ from, to }) =>
  pipe(all({ from, to }), all({ added, deleted, updated }));
