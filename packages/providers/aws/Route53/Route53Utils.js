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
  isDeepEqual,
  isEmpty,
  map,
  not,
  omit,
  or,
  pick,
  pipe,
  pluck,
  tap,
  tryCatch,
  when,
} from "riocuru";

export const filterEmptyResourceRecords = when(
  pipe(get("ResourceRecords"), isEmpty),
  omit(["ResourceRecords"])
);
