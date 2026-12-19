import rubico from "rubico";
const {
  map,
  pipe,
  tap,
  tryCatch,
  get,
  switchCase,
  pick,
  filter,
  assign,
  fork,
  or,
  not,
  eq,
  omit,
  and,
} = rubico;
import rubicoX from "rubico/x/index.js";
const {
  find,
  pluck,
  defaultsDeep,
  isEmpty,
  identity,
  differenceWith,
  isDeepEqual,
  flatten,
} = rubicoX;

export const filterEmptyResourceRecords = switchCase([
  pipe([get("ResourceRecords"), isEmpty]),
  omit(["ResourceRecords"]),
  identity,
]);
