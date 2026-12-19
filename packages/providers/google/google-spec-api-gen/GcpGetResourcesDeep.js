import assert from "node:assert";
import {
  append,
  callProp,
  filter,
  flatten,
  gte,
  isEmpty,
  isObject,
  keys,
  map,
  not,
  or,
  pipe,
  size,
  switchCase,
  tap,
  unless,
  values,
} from "riocuru";

const buildParentPath = (key) =>
  pipe(
    unless(
      or(
        () => isEmpty(key),
        () => key === "resources"
      ),
      append(key)
    )
  );

const getResourcesDeep =
  ({ parentPath = [], accumulator = [] } = {}) =>
  (properties = {}) =>
    pipe(
      () => properties,
      map.entries(([key, obj]) => [
        key,
        pipe(
          () => obj,
          switchCase(
            () => key === "methods",
            pipe(
              keys,
              switchCase(
                gte(size, 2),
                pipe(
                  () => parentPath,
                  callProp("join", "."),
                  (typeFull) => [{ typeFull, methods: obj }]
                ),
                () => []
              )
            ),
            Array.isArray,
            () => [],
            isObject,
            getResourcesDeep({ parentPath: buildParentPath(key)(parentPath) }),
            // Default
            () => []
          )
        )(),
      ]),
      values,
      filter(not(isEmpty)),
      flatten,
      (results) => [...accumulator, ...results]
    )();

export { getResourcesDeep };
