import {
  and,
  callProp,
  filter,
  identity,
  isFunction,
  isObject,
  keys,
  map,
  noop,
  not,
  pipe,
  switchCase,
  tryCatch,
  uniq,
} from "riocuru";

// gencode writes the keys in the order of the API, which is not always the same: AWS and the
// AWS Emulator have their own. The order of the existing resources.js is kept instead.

const isPlainObject = and(isObject, not(Array.isArray), not(isFunction));

const sortElementsAs = (target) => (elements) =>
  Array.from(elements, (element, index) =>
    sortKeysAs(target[index] ?? target[0])(element)
  );

const sortEntriesAs = (target) => (live) =>
  pipe(
    [...keys(target), ...keys(live)],
    uniq,
    filter((name) => Object.hasOwn(live, name)),
    map((name) => [name, sortKeysAs(target[name])(live[name])]),
    Object.fromEntries
  );

// sortKeysAs({ b: 1, a: 1 })({ a: 2, b: 3, c: 4 }) => { b: 3, a: 2, c: 4 }
// The keys that target does not have go last. No value is changed.
export const sortKeysAs = (target) =>
  switchCase(
    and(Array.isArray, () => Array.isArray(target)),
    sortElementsAs(target),
    and(isPlainObject, () => isPlainObject(target)),
    sortEntriesAs(target),
    identity
  );

const getFrom = (targets) => (key) => targets.get(key);

const toKey = ({ groupType, name }) => `${groupType}::${name}`;

// Only the keys matter: the values which need the other resources are left empty.
const readProperties = (config) =>
  tryCatch(
    callProp("properties", {
      config,
      getId: () => "",
      generatePassword: () => "",
      multiline: () => "",
    }),
    noop
  );

const listTargets = ({ provider }) => provider?.getTargetResources?.() ?? [];

// createSortAsTarget({ provider, config })({ resource })(properties)
// => the properties, with their keys in the order of the resource with the same name in resources.js
export const createSortAsTarget = ({ provider, config }) =>
  pipe(
    { provider },
    listTargets,
    map((resource) => [toKey(resource), resource]),
    (entries) => new Map(entries),
    (targets) =>
      ({ resource }) =>
      (properties) =>
        pipe(
          resource,
          toKey,
          getFrom(targets),
          readProperties(config),
          (target) => sortKeysAs(target)(properties)
        )
  );
