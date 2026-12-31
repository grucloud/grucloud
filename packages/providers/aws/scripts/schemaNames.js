// Compares the names written by hand in the resources with the schema of their service.
import { isDeepStrictEqual } from "node:util";
import {
  all,
  assign,
  eq,
  filter,
  filterOut,
  find,
  flatMap,
  get,
  identity,
  isEmpty,
  isFunction,
  isIn,
  join,
  keys,
  last,
  map,
  not,
  or,
  pipe,
  slice,
  some,
  split,
  switchCase,
  tryCatch,
  uniq,
  when,
} from "riocuru";
import { PAGING } from "../paging.js";
import { findOperation, followTarget, readOutput } from "./readOnlyFields.js";

// AWS sends them from all its services, and the schemas do not always have them:
// https://docs.aws.amazon.com/IAM/latest/APIReference/CommonErrors.html
const COMMON_ERRORS = [
  "AccessDenied",
  "AccessDeniedException",
  "InternalFailure",
  "InvalidAction",
  "InvalidParameterValue",
  "ValidationError",
  "ValidationException",
];

// Some getList are functions, which give their options to the client
const readList = (getList) =>
  getList({
    client: { getList: identity, getListWithParent: identity },
    endpoint: () => ({}),
    getById: () => identity,
    config: {},
  });

const findList = pipe(
  get("getList"),
  when(
    isFunction,
    tryCatch(readList, () => undefined)
  )
);

// The operations with the field that they read: [{ name, method, field }]
const findReads = (model) => [
  pipe(model, findList, (list) => ({
    name: "getParam",
    method: list?.method,
    field: list?.getParam,
  })),
  {
    name: "getField",
    method: model.getById?.method,
    field: model.getById?.getField,
  },
];

const dropLast = slice(0, -1);

const followMember = (shapes) => (name) =>
  followTarget({ shapes, path: ["members", name] });

// "DistributionList.Items": Items is a member of what DistributionList gives.
// Its own shape may not be in the schema: smithy.api#String
const hasField =
  (shapes) =>
  ({ output, field }) =>
    pipe(
      field,
      split("."),
      (names) => [
        ...pipe(names, dropLast, map(followMember(shapes))),
        get(["members", last(names)]),
      ],
      (stages) => pipe(output, ...stages)
    );

const toWrongField = pipe(
  assign({
    given: pipe(get("output.members"), keys, join(", ")),
  }),
  ({ name, method, field, given }) =>
    `${name} "${field}": ${method} gives ${given}`
);

const assignOutput = (shapes) =>
  assign({
    output: pipe(
      all({ method: get("method"), shapes: () => shapes }),
      readOutput
    ),
  });

export const findWrongFields = ({ shapes, model }) =>
  pipe(
    model,
    findReads,
    filter(get("field")),
    map(assignOutput(shapes)),
    // operationNames.offline.test.js checks the operations
    filter(get("output")),
    filterOut(hasField(shapes)),
    map(toWrongField)
  );

const isError = pipe(last, get(["traits", "smithy.api#error"]));

const hasCode = pipe(last, get("members"), or(get("code"), get("Code")));

// The name of the error, and its code on the older services
const toErrorNames = ([id, { traits }]) => [
  pipe(id, split("#"), last),
  traits["aws.protocols#awsQueryError"]?.code,
];

// EC2 does not list its errors, and the ones of a few services also have a code, which
// ignoreErrorCodes accepts, and whose values are not in the schema
const canCheck = not(or(isEmpty, some(hasCode)));

const findIgnored = pipe(
  (model) => [model, model.getById, model.destroy],
  flatMap(get("ignoreErrorCodes", [])),
  uniq
);

export const findUnknownErrors = ({ shapes, model }) =>
  pipe(
    shapes,
    Object.entries,
    filter(isError),
    switchCase(
      canCheck,
      pipe(flatMap(toErrorNames), (errors) =>
        pipe(model, findIgnored, filterOut(isIn([...errors, ...COMMON_ERRORS])))
      ),
      () => []
    )
  );

const isService = pipe(last, eq(get("type"), "service"));

const PAGINATED = ["traits", "smithy.api#paginated"];

const findDefaultTokens = pipe(
  Object.entries,
  find(isService),
  last,
  get(PAGINATED, {})
);

// The tokens of the service, unless the operation has its own
const findTokens = ({ shapes, method }) =>
  pipe(
    { shapes, method },
    findOperation,
    get(PAGINATED),
    when(Boolean, (tokens) => ({ ...findDefaultTokens(shapes), ...tokens }))
  );

// The names that readPages uses: the first ones that the operation gives
const findPaging = ({ shapes, paging, output }) =>
  pipe(paging, find(pipe(([field]) => ({ output, field }), hasField(shapes))));

const isRightPaging = ({ tokens, names }) =>
  isDeepStrictEqual(names, [tokens.outputToken, tokens.inputToken]);

// The lists which would stop at the first page. paging: [] does it on purpose.
export const findWrongPaging = ({ shapes, model }) =>
  pipe(
    model,
    findList,
    (list) => [list],
    filter(get("method")),
    map(({ method, paging = PAGING }) => ({ shapes, method, paging })),
    filterOut(pipe(get("paging"), isEmpty)),
    map(assign({ tokens: findTokens, output: readOutput })),
    filter(get("tokens")),
    map(assign({ names: findPaging })),
    filterOut(isRightPaging),
    map(
      ({ method, tokens }) =>
        `${method} gives ${tokens.outputToken} and wants ${tokens.inputToken}`
    )
  );
