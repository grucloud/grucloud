import assert from "assert";
import { identity, isObject, map, pipe, switchCase, tap } from "riocuru";
const deepMap = (predicate) =>
  pipe(
    tap((params) => {
      assert(predicate);
    }),
    switchCase(
      Array.isArray,
      pipe(map((obj) => deepMap(predicate)(obj))),
      isObject,
      pipe(
        Object.entries,
        map(([key, value]) =>
          pipe(
            () => value,
            switchCase(
              Array.isArray,
              pipe(
                map((obj) => deepMap(predicate)(obj)),
                (result) => [key, result]
              ),
              isObject,
              pipe(
                (obj) => deepMap(predicate)(obj),
                (result) => [key, result]
              ),
              predicate([key, value])
            )
          )()
        ),
        Object.fromEntries
      ),
      identity
    )
  );

export { deepMap };
