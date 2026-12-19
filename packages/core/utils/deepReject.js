import assert from "assert";
import {
  identity,
  isObject,
  map,
  pipe,
  reduce,
  switchCase,
  tap,
} from "riocuru";
const deepReject = (predicate) =>
  pipe(
    tap((params) => {
      assert(predicate);
    }),
    switchCase(
      Array.isArray,
      pipe(map((obj) => deepReject(predicate)(obj))),
      isObject,
      pipe(
        Object.entries,
        reduce(
          (acc, [key, value]) =>
            pipe(
              () => value,
              switchCase(
                Array.isArray,
                pipe(
                  map((obj) => deepReject(predicate)(obj)),
                  (result) => ({
                    ...acc,
                    [key]: result,
                  })
                ),
                () => value instanceof Date,
                pipe(
                  switchCase(
                    () => predicate([key, value]),
                    () => acc,
                    () => ({ ...acc, [key]: value.toUTCString() })
                  )
                ),
                isObject,
                pipe(
                  () => deepReject(predicate)(value),
                  (result) => ({
                    ...acc,
                    [key]: result,
                  })
                ),
                pipe(
                  switchCase(
                    () => predicate([key, value]),
                    () => acc,
                    () => ({ ...acc, [key]: value })
                  )
                )
              )
            )(),
          {}
        )
      ),
      identity
    )
  );

export { deepReject };
