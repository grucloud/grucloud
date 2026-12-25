import {
  append,
  callProp,
  eq,
  filterOut,
  flatten,
  gte,
  isEmpty,
  isObject,
  keys,
  map,
  or,
  pipe,
  size,
  switchCase,
  unless,
  values,
} from "riocuru";

const buildParentPath = (key) =>
  pipe(
    unless(
      or(
        () => isEmpty(key),
        eq(() => key, "resources")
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
            eq(() => key, "methods"),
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
      filterOut(isEmpty),
      flatten,
      (results) => [...accumulator, ...results]
    )();

export { getResourcesDeep };
