import {
  callProp,
  identity,
  isIn,
  isObject,
  map,
  pipe,
  switchCase,
} from "riocuru";
const deepSortKey = (input = {}) =>
  pipe(
    switchCase(
      Array.isArray,
      pipe(map((obj) => deepSortKey(input)(obj))),
      isObject,
      pipe(
        Object.entries,
        callProp("sort", (a, b) => a[0].localeCompare(b[0])),
        map(([key, value]) =>
          pipe(
            () => value,
            switchCase(
              () => pipe(key, isIn(input.keysExclude)),
              identity,
              Array.isArray,
              pipe(map((obj) => deepSortKey(input)(obj))),
              isObject,
              pipe((obj) => deepSortKey(input)(obj)),
              identity
            ),
            (obj) => [key, obj]
          )()
        ),
        Object.fromEntries
      ),
      identity
    )
  );

export { deepSortKey };
