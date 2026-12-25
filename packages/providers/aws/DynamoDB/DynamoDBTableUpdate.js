import {
  and,
  assign,
  callProp,
  defaultsDeep,
  filter,
  filterOut,
  flatten,
  get,
  isDeepEqual,
  isEmpty,
  isIn,
  keys,
  map,
  pick,
  pipe,
  some,
  tap,
  unless,
} from "riocuru";
import { retryCall } from "@grucloud/core/Retry.js";

// The parameters that updateTable changes. AWS accepts one group per request:
// "DeletionProtection modification must be the only operation in the request"
const OPERATIONS = [
  ["DeletionProtectionEnabled"],
  ["BillingMode", "ProvisionedThroughput"],
  ["StreamSpecification"],
];

const isSupported = isIn(flatten(OPERATIONS));

const findChangedKeys = pipe(
  get("liveDiff"),
  ({ added, updated }) => ({ ...added, ...updated }),
  keys
);

const rejectUnsupported = ({ name, changedKeys }) =>
  pipe(
    changedKeys,
    filterOut(isSupported),
    unless(
      isEmpty,
      pipe(callProp("join", ", "), (unsupported) =>
        Promise.reject(new Error(`${name}: cannot update ${unsupported}`))
      )
    )
  );

const buildRequests = ({ payload, changedKeys }) =>
  pipe(
    OPERATIONS,
    filter(some(isIn(changedKeys))),
    map((operation) => pipe(payload, pick(["TableName", ...operation])))
  );

// The live table already has every value of the request
const isApplied = (request) => (live) =>
  pipe(request, defaultsDeep(live), isDeepEqual(live));

const waitForUpdate =
  ({ name, live, lives, config, getById, isInstanceUp }) =>
  (request) =>
    retryCall({
      name: `updateTable isUp: ${name}`,
      fn: pipe(
        () => live,
        getById({ lives, config }),
        and(isInstanceUp, isApplied(request))
      ),
      config,
    });

// https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_UpdateTable.html
export const updateTable =
  ({ isInstanceUp }) =>
  ({ endpoint, getById }) =>
    pipe(
      assign({ changedKeys: pipe(get("diff"), findChangedKeys) }),
      tap(rejectUnsupported),
      (params) =>
        pipe(
          params,
          buildRequests,
          map.series(
            pipe(
              tap(endpoint().updateTable),
              tap(waitForUpdate({ ...params, getById, isInstanceUp }))
            )
          )
        )
    );
