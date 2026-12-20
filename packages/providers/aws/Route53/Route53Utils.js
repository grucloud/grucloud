import {
  all,
  and,
  assign,
  defaultsDeep,
  differenceWith,
  eq,
  filter,
  find,
  flatten,
  get,
  identity,
  isDeepEqual,
  isEmpty,
  map,
  not,
  omit,
  or,
  pick,
  pipe,
  pluck,
  switchCase,
  tap,
  tryCatch,
} from "riocuru";

export const filterEmptyResourceRecords = switchCase(
  pipe(get("ResourceRecords"), isEmpty),
  omit(["ResourceRecords"]),
  identity
);
