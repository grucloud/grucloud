import assert from "node:assert";
import {
  and,
  filter,
  filterOut,
  first,
  flatMap,
  forEach,
  get,
  identity,
  isEmpty,
  isIn,
  join,
  keys,
  last,
  map,
  pick,
  pipe,
  some,
  sortBy,
  tap,
  when,
} from "riocuru";
import { retryCall } from "@grucloud/core/Retry.js";

const checkModifiable = ({ name, modifiable }) =>
  pipe(
    filterOut(isIn(modifiable)),
    join(", "),
    tap((fields) => {
      assert(
        isEmpty(fields),
        `AWS cannot change ${fields} on an existing ${name}`
      );
    })
  );

// The names of the fields to change, or an error when AWS cannot change one of them
const getChangedFields = ({ name, modifiable }) =>
  pipe(
    get("liveDiff"),
    ({ added, updated }) => ({ ...added, ...updated }),
    keys,
    tap(checkModifiable({ name, modifiable }))
  );

// The fields which change, each one with its whole value
export const pickModifiable =
  ({ name, modifiable }) =>
  ({ payload, diff }) =>
    pipe(diff, getChangedFields({ name, modifiable }), (fields) =>
      pipe(payload, pick(fields))
    );

const isNeeded = ({ changed, payload, live }) =>
  and(pipe(get("fields"), some(isIn(changed))), ({ isUsed = () => true }) =>
    isUsed({ payload, live })
  );

// An update function for the resources that AWS changes with several operations.
// operations: [{ fields, isUsed, method, toParams }], called one after the other when one of
// their fields changes. Without any operation, the resource cannot be changed.
export const updateByOperations =
  ({ name, operations, isInstanceUp = () => true }) =>
  ({ endpoint, getById }) =>
  ({ payload, live, diff, lives, config }) =>
    pipe(
      diff,
      getChangedFields({
        name,
        modifiable: pipe(operations, flatMap(get("fields"))),
      }),
      (changed) =>
        pipe(operations, filter(isNeeded({ changed, payload, live }))),
      forEach.series(({ method, toParams }) =>
        pipe(
          { payload, live },
          toParams,
          (params) => endpoint()[method](params),
          () => ({
            name: `${method} ${name}`,
            fn: pipe(() => live, getById({ lives, config }), isInstanceUp),
            config,
          }),
          retryCall
        )
      )
    );

// AWS does not keep the order of these lists
export const sortFields = (fields) =>
  map.entries(
    when(
      and(pipe(first, isIn(fields)), pipe(last, Array.isArray)),
      ([field, values]) => [field, pipe(values, sortBy(identity))]
    )
  );
