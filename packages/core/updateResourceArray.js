import assert from "assert";
import { get, map, or, pipe, tap } from "riocuru";
import { diffArrays } from "@grucloud/diff";

export const updateResourceArray =
  ({ endpoint, arrayPath, onAdd, onRemove }) =>
  ({ payload, live, diff }) =>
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
          () => ({ live, payload }),
          diffArrays({
            from: get(`live.${arrayPath}`, () => []),
            to: get(`payload.${arrayPath}`, () => []),
          }),
          tap(pipe(get("removed"), map.series(onRemove({ endpoint, live })))),
          tap(
            pipe(get("added"), map.series(onAdd({ endpoint, live, payload })))
          )
        )
      )
    )();
