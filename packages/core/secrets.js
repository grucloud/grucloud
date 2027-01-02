// The secrets of a resource are never displayed: a plan or a list often ends in the logs of a CI.
// They are the environmentVariables of its definition, unless their isSecret tells otherwise.
import {
  and,
  eq,
  filter,
  first,
  get,
  isDeepEqual,
  isEmpty,
  isIn,
  isObject,
  pipe,
  pluck,
  reduce,
  replaceAll,
  slice,
  split,
  switchCase,
  when,
} from "riocuru";

const HIDDEN = "********";

const hide = switchCase(
  ({ value, from }) => isDeepEqual(value)(from),
  HIDDEN,
  `${HIDDEN} (changed)`
);

// "Users[].Password" => ["Users", "[]", "Password"]
const toKeys = pipe(replaceAll("[]", ".[]"), split("."));

const isMissing = pipe(get("value"), isIn([undefined, null]));

// A path without "[]" also hides the secrets of an array.
const toItemKeys = when(eq(first, "[]"), slice(1));

const hideItems = ({ keys, value, from }) =>
  value.map((item, index) =>
    hideAt({ keys: toItemKeys(keys), value: item, from: from?.[index] })
  );

const hideKey = ({ keys: [key, ...keys], value, from }) => ({
  ...value,
  [key]: hideAt({ keys, value: value[key], from: from?.[key] }),
});

const hasKey = and(pipe(get("value"), isObject), ({ keys: [key], value }) =>
  Object.hasOwn(value, key)
);

const hideAt = switchCase(
  isMissing,
  get("value"),
  pipe(get("keys"), isEmpty),
  hide,
  pipe(get("value"), Array.isArray),
  hideItems,
  hasKey,
  hideKey,
  get("value")
);

const toSecretPaths = ({ environmentVariables = [], properties }) =>
  pipe(
    environmentVariables,
    filter(({ isSecret = () => true }) => isSecret(properties)),
    pluck("path")
  );

// from: the previous properties, to tell which secrets change
export const hideSecrets =
  ({ environmentVariables, from }) =>
  (properties) =>
    pipe(
      { environmentVariables, properties },
      toSecretPaths,
      reduce(
        (value, path) =>
          hideAt({ keys: toKeys(path), value, from: from ?? value }),
        properties
      )
    );
