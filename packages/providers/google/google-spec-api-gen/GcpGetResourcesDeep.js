import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, filter, or, switchCase, not, map, gte } = rubico;
import rubicoX from "rubico/x/index.js";
const {
  isEmpty,
  flatten,
  values,
  isObject,
  unless,
  append,
  keys,
  size,
  callProp,
} = rubicoX;

const buildParentPath = (key) =>
  pipe([
    unless(or([() => isEmpty(key), () => key === "resources"]), append(key)),
  ]);

const getResourcesDeep =
  ({ parentPath = [], accumulator = [] } = {}) =>
  (properties = {}) =>
    pipe([
      () => properties,
      map.entries(([key, obj]) => [
        key,
        pipe([
          () => obj,
          switchCase([
            () => key === "methods",
            pipe([
              keys,
              switchCase([
                gte(size, 2),
                pipe([
                  () => parentPath,
                  callProp("join", "."),
                  (typeFull) => [{ typeFull, methods: obj }],
                ]),
                () => [],
              ]),
            ]),
            Array.isArray,
            () => [],
            isObject,
            getResourcesDeep({ parentPath: buildParentPath(key)(parentPath) }),
            // Default
            () => [],
          ]),
        ])(),
      ]),
      values,
      filter(not(isEmpty)),
      flatten,
      (results) => [...accumulator, ...results],
    ])();

export { getResourcesDeep };
