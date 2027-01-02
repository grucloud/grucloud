// Changes the tags of the resources without AWS, and compares what they send with the schema
// of their service.
import { configProviderDefault } from "@grucloud/core/Common.js";
import {
  dropLast,
  all,
  and,
  applyTo,
  assign,
  evolve,
  filter,
  first,
  flatMap,
  get,
  identity,
  isEmpty,
  isIn,
  isObject,
  isString,
  join,
  keys,
  map,
  not,
  pipe,
  prepend,
  some,
  switchCase,
  tryCatch,
  uniq,
  values,
  intersection,
  difference,
} from "riocuru";
import { readInput } from "./readOnlyFields.js";

const CONFIG = {
  ...configProviderDefault,
  accountId: () => "123456789012",
  partition: "aws",
  projectName: "project",
  providerName: "aws",
  region: "us-east-1",
};

const ARN = "arn:aws:service:us-east-1:123456789012:type/id";

// The fields which contain the ARN on SNS, Lambda, CodePipeline and EKS
const NESTED = ["Attributes", "Configuration", "metadata", "oidc"];

const isField = and(isString, not(isIn(["then", "toJSON"])));

const NO_FIELDS = {};

const fakeField = switchCase(
  isIn(NESTED),
  () => fakeLive(NO_FIELDS),
  isField,
  ARN,
  undefined
);

// A live resource which has all the fields
const fakeLive = (fields) =>
  new Proxy(fields, {
    get: (target, name) => target[name] ?? fakeField(name),
    has: () => true,
  });

const DEPENDENCY = {
  live: fakeLive(NO_FIELDS),
  config: fakeLive(NO_FIELDS),
  resource: { name: "dependency" },
};

const fakeDependencies = map(
  switchCase(
    get("list"),
    () => [DEPENDENCY],
    () => DEPENDENCY
  )
);

// The tags that GruCloud adds to all the resources
const readDefault = ({ operations, dependencies = {} }) =>
  pipe(
    {
      name: "name",
      namespace: "namespace",
      // A security group needs it
      properties: { GroupName: "name" },
      dependencies,
      config: CONFIG,
      lives: {},
    },
    evolve({ dependencies: fakeDependencies }),
    operations.configDefault
  );

const assignShape = assign({
  shape: ({ shapes, target }) => pipe(shapes, get([target])),
});

const SAMPLES = {
  structure: ({ shapes, shape }) =>
    pipe(shape, get("members"), map(fakeMember(shapes))),
  list: ({ shapes, shape }) =>
    pipe(shape, all([pipe(get("member"), fakeMember(shapes))])),
  map: ({ shapes, shape }) =>
    pipe(shape, all({ key: pipe(get("value"), fakeMember(shapes)) })),
};

const fakeValue = (params) =>
  pipe(
    SAMPLES,
    get([params.shape?.type], () => () => "value"),
    applyTo(params)
  );

const fakeMember =
  (shapes) =>
  ({ target }) =>
    pipe({ shapes, target }, assignShape, fakeValue);

const isTags = isIn(["Tags", "tags", "TagSpecifications"]);

const hasTags = pipe(keys, some(isTags));

const pickTags = pipe(
  Object.entries,
  filter(pipe(first, isTags)),
  Object.fromEntries
);

// The tags that the operation which creates the resource accepts
const readSchemaTarget = (resource) =>
  pipe(
    resource,
    all({
      shapes: get("shapes"),
      method: get("operations.create", ""),
    }),
    readInput,
    get("members", {}),
    pickTags,
    map(fakeMember(resource.shapes))
  );

// A few resources cannot be created with fake values
const readTarget = tryCatch(readDefault, (_, resource) =>
  readSchemaTarget(resource)
);

// A security group sorts them
const NO_TAGS = { IpPermissions: [], IpPermissionsEgress: [] };

const compareTags = ({ compare, target }) =>
  pipe(
    {
      target,
      live: NO_TAGS,
      config: CONFIG,
      lives: {},
      programOptions: {},
      propertiesDefault: {},
      targetResources: [],
    },
    compare,
    get("tags")
  );

const isMap = and(isObject, not(Array.isArray));

const isRequired = get(["traits", "smithy.api#required"]);

const findUnknown = ({ names, given, path }) =>
  pipe(
    given,
    difference(names),
    map((name) => `${path}${name} is not one of ${names.join(", ")}`)
  );

const findMissing = ({ names, given, members, path }) =>
  pipe(
    names,
    filter((name) => pipe(members, get([name]), isRequired)),
    difference(given),
    map((name) => `${path}${name} is missing`)
  );

const checkMembers = ({ shapes, names, given, members, value, path }) =>
  pipe(
    names,
    intersection(given),
    flatMap((name) =>
      checkValue({
        shapes,
        target: members[name].target,
        value: value[name],
        path: `${path}${name}.`,
      })
    )
  );

const checkStructure = pipe(
  assign({
    members: get("shape.members", {}),
    given: pipe(get("value"), keys),
  }),
  assign({ names: pipe(get("members"), keys) }),
  (params) => [findUnknown, findMissing, checkMembers].map(applyTo(params)),
  flatMap(identity)
);

const checkItems =
  (field) =>
  ({ shapes, shape, value, path }) =>
    pipe(
      value,
      values,
      flatMap((item) =>
        checkValue({ shapes, target: shape[field].target, value: item, path })
      )
    );

const TYPES = {
  structure: { name: "a structure", is: isMap, check: checkStructure },
  list: { name: "a list", is: Array.isArray, check: checkItems("member") },
  map: { name: "a map", is: isMap, check: checkItems("value") },
  string: { name: "a string", is: isString, check: () => [] },
};

// The types of Smithy, such as smithy.api#String, and the numbers are not checked
const ANY = { is: () => true, check: () => [] };

const checkType = switchCase(
  ({ type, value }) => type.is(value),
  ({ type, ...params }) => type.check(params),
  ({ type, path }) => [`${pipe(path, dropLast(1))} is not ${type.name}`]
);

const checkValue = pipe(
  assignShape,
  assign({ type: ({ shape }) => TYPES[shape?.type] ?? ANY }),
  checkType
);

const checkInput = switchCase(get("shape"), checkStructure, () => [
  "is not an operation",
]);

const checkCall =
  (shapes) =>
  ({ method, input }) =>
    pipe(
      { shapes, method, value: input, path: "" },
      assign({ shape: readInput }),
      checkInput,
      map(prepend(`${method}: `))
    );

const addTo = (calls) => (call) => calls.push(call);

const readOperation = (calls) => (_, method) => (input) =>
  pipe({ method, input }, addTo(calls), () => ({}));

const fakeEndpoint = (calls) => () =>
  new Proxy({}, { get: readOperation(calls) });

// The operations that the tagger calls, with their inputs
const readCalls = ({ change, live, value, calls = [] }) =>
  pipe(
    calls,
    (calls) => ({ endpoint: fakeEndpoint(calls), endpointConfig: {} }),
    change,
    applyTo({ live, id: ARN }),
    applyTo(value),
    () => calls
  );

const readTagger = ({ operations: { tagger = () => ({}) } }) =>
  tagger({ config: CONFIG });

export const hasTagger = pipe(readTagger, get("tagResource"));

// Adds the tags of the target, then removes them
const toChanges = ({ tagger, live, tags }) => [
  { change: tagger.tagResource, live, value: tags.targetTags },
  { change: tagger.untagResource, live, value: tags.targetKeys },
];

const checkChanges = (params) =>
  pipe(
    params,
    toChanges,
    flatMap(readCalls),
    flatMap(checkCall(params.shapes)),
    uniq
  );

export const findWrongTags = pipe(
  assign({ target: readTarget }),
  switchCase(
    pipe(get("target"), hasTags),
    pipe(
      assign({
        tagger: readTagger,
        live: pipe(get("target"), pickTags, fakeLive),
        tags: compareTags,
      }),
      switchCase(
        pipe(get("tags.targetTags"), isEmpty),
        () => ["the comparison does not find the tags"],
        checkChanges
      )
    ),
    // Some resources have no tags on AWS
    () => []
  )
);
