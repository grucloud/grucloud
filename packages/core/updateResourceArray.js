import assert from "assert";
import { filter, get, isDeepEqual, map, or, pipe, tap } from "riocuru";
import * as Diff from "diff";
const diffArrayOptions = {
  // eslint-disable-next-line riocuru/no-multiple-params
  comparator: (left, right) => isDeepEqual(left)(right),
};

export const updateResourceArray =
  ({ endpoint, arrayPath, onAdd, onRemove }) =>
  async ({ payload, live, diff }) =>
    pipe(
      tap((params) => {
        assert(endpoint);
        assert(arrayPath);
      }),
      () => diff,
      tap.if(
        or(
          get(`liveDiff.updated.${arrayPath}`),
          get(`targetDiff.added.${arrayPath}`),
          get(`liveDiff.added.${arrayPath}`)
        ),
        pipe(
          () => [live, payload],
          map(get(arrayPath, () => [])),
          ([liveArray, payloadArray]) =>
            Diff.diffArrays(liveArray, payloadArray, diffArrayOptions),
          (arrayDiff) =>
            pipe(
              () => arrayDiff,
              filter(get("removed")),
              map.series(
                pipe(get("value"), map.series(onRemove({ endpoint, live })))
              ),
              () => arrayDiff,
              filter(get("added")),
              map.series(
                pipe(
                  get("value"),
                  map.series(onAdd({ endpoint, live, payload }))
                )
              )
            )()
        )
      )
    )();
