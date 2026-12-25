import {
  all,
  and,
  callProp,
  eq,
  filter,
  get,
  isIn,
  keys,
  map,
  not,
  or,
  pipe,
  switchCase,
} from "riocuru";

const isPlainObject = pipe(
  (value) => Object.prototype.toString.call(value),
  eq("[object Object]")
);

const both = (predicate) =>
  and(pipe(get("live"), predicate), pipe(get("target"), predicate));

// The policies are written by the user only
const isPolicy = pipe(get("target.Statement"), Array.isArray);

const toChildren = ({ live, target, path, ...other }) =>
  pipe(
    live,
    keys,
    map((key) => ({
      ...other,
      key,
      live: live[key],
      target: target[key],
      path: [...path, key],
    }))
  );

const toItems = ({ live, target, ...other }) =>
  live.map((item, index) => ({
    ...other,
    live: item,
    target: target[index],
  }));

const isInTarget = pipe(get("target"), not(eq(undefined)));

const isRemovable = ({ path, propertiesRemovable }) =>
  pipe(path, callProp("join", "."), isIn(propertiesRemovable));

const visit = ({ isUserKey }) =>
  switchCase(
    or(isUserKey, isPolicy),
    get("live"),
    both(Array.isArray),
    pipe(
      toItems,
      // In an arrow: visit is recursive
      map((item) => visit({ isUserKey })(item))
    ),
    both(isPlainObject),
    pipe(
      toChildren,
      filter(or(isInTarget, isUserKey, isRemovable)),
      map((child) => [child.key, visit({ isUserKey })(child)]),
      Object.fromEntries
    ),
    get("live")
  );

/**
 * Omits from live the properties that target does not have, at any depth:
 * the cloud provider adds its own, the user has neither set nor changed them.
 *
 * Kept, so that removing them from target is a change:
 * - the items of the arrays
 * - the policies, and the properties in userKeys: only the user writes them
 * - the paths in propertiesRemovable: the resource knows how to remove them
 */
export const omitLiveOnly = ({ userKeys = [] } = {}) =>
  pipe(
    all({
      live: get("live"),
      target: get("target"),
      propertiesRemovable: get("propertiesRemovable", []),
      path: () => [],
    }),
    visit({ isUserKey: pipe(get("key"), isIn(userKeys)) })
  );
