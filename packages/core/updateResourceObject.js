import assert from "assert";
import { get, includes, keys, or, pipe, switchCase, tap } from "riocuru";
export const updateResourceObject =
  ({ path, onAdded, onUpdated, onDeleted }) =>
  async ({ endpoint, payload, live, diff }) =>
    pipe(
      tap((params) => {
        // assert(endpoint);
        assert(path);
        assert(payload);
        assert(live);
      }),
      () => diff,
      switchCase(
        // Updated
        pipe(get(`liveDiff.updated`), keys, includes(path)),
        pipe(() => payload, onUpdated({ endpoint, live })),
        // Added
        or(get(`liveDiff.added.${path}`)),
        pipe(() => payload, onAdded({ endpoint, live })),
        // Deleted
        or(get(`targetDiff.added.${path}`)),
        pipe(() => payload, onDeleted({ endpoint, live })),
        undefined
      )
    )();
