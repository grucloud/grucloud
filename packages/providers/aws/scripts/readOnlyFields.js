import {
  all,
  and,
  assign,
  defaultsDeep,
  eq,
  filter,
  filterOut,
  find,
  first,
  flatMap,
  get,
  gt,
  isEmpty,
  isIn,
  keys,
  last,
  lte,
  map,
  not,
  objOf,
  or,
  pipe,
  size,
  some,
  split,
  switchCase,
  toLowerCase,
  uniq,
  unless,
  when,
  isNotEmpty,
} from "riocuru";

const isStructure = eq(get("type"), "structure");

const isList = eq(get("type"), "list");

// "com.amazonaws.efs#DescribeMountTargets" => "describemounttargets"
const toOperation = pipe(first, split("#"), get("1", ""), toLowerCase);

const isOperation = (method) => pipe(toOperation, eq(method.toLowerCase()));

export const findOperation = ({ shapes, method }) =>
  pipe(shapes, Object.entries, find(isOperation(method)), last);

export const followTarget = ({ shapes, path }) =>
  pipe(get([...path, "target"]), (target) => pipe(shapes, get([target])));

const toItem = (shapes) =>
  when(isList, followTarget({ shapes, path: ["member"] }));

export const readInput = ({ shapes, method }) =>
  pipe(
    { shapes, method },
    findOperation,
    followTarget({ shapes, path: ["input"] })
  );

// What the operation gives, or its field: { method: "describeTable", field: "Table" }
export const readOutput = ({ shapes, method, field }) =>
  pipe(
    { shapes, method },
    findOperation,
    followTarget({ shapes, path: ["output"] }),
    when(
      () => field,
      pipe(followTarget({ shapes, path: ["members", field] }), toItem(shapes))
    )
  );

const isRequired = pipe(last, get(["traits", "smithy.api#required"]));

const isMemberOf = (shape) => (name) => pipe(shape, get(["members", name]));

// A field which update requires, and which create does not have, is the id of the resource
const omitIds = ({ create, update }) =>
  pipe(
    update,
    get("members"),
    Object.entries,
    filterOut(and(isRequired, not(pipe(first, isMemberOf(create))))),
    Object.fromEntries,
    objOf("members")
  );

// A structure may contain itself
const MAX_DEPTH = 5;

// Enough for the settings that create wants in another structure
const MAX_NAMES_DEPTH = 3;

const findMemberNames =
  ({ shapes, depth }) =>
  ([name, { target }]) => [
    name,
    ...findNames({ shapes, shape: shapes[target], depth: depth + 1 }),
  ];

// The names of the fields at all the levels of a shape
const findNames = switchCase(
  pipe(get("depth"), gt(MAX_NAMES_DEPTH)),
  ({ shapes, shape, depth }) =>
    pipe(
      shape,
      toItem(shapes),
      get("members", {}),
      Object.entries,
      flatMap(findMemberNames({ shapes, depth }))
    ),
  () => []
);

const isTags = pipe(toLowerCase, isIn(["tags", "taglist", "tagset"]));

const MIN_LENGTH = 4;

const isLong = pipe(size, lte(MIN_LENGTH));

const contains = ({ longer, shorter }) =>
  longer.toLowerCase().includes(shorter.toLowerCase());

// "State" and "DesiredState"
const isLike = (name) =>
  and(
    () => isLong(name),
    isLong,
    or(
      (accepted) => contains({ longer: accepted, shorter: name }),
      (accepted) => contains({ longer: name, shorter: accepted })
    )
  );

// create wants the "Name" of an ACL as "ACLName", which AWS does not give
const isRenamed = ({ live, name, accepted }) =>
  pipe(accepted, filterOut(isMemberOf(live)), some(isLike(name)));

// create wants the fields of "Configuration" without "Configuration"
const isUnwrapped = ({ shapes, live, name, accepted }) =>
  pipe(
    live,
    readMember({ shapes, name }),
    toItem(shapes),
    get("members", {}),
    keys,
    some(isIn(accepted))
  );

// create or update may accept the field elsewhere, or under another name: when in doubt, it is
// not read-only
const isAcceptedElsewhere = or(
  pipe(get("name"), isTags),
  ({ name, accepted }) => pipe(name, isIn(accepted)),
  isRenamed,
  isUnwrapped
);

const toReadOnly = switchCase(
  isAcceptedElsewhere,
  () => [],
  ({ parent, name }) => [`${parent}${name}`]
);

const readMember = ({ shapes, name }) =>
  followTarget({ shapes, path: ["members", name] });

const toParent = ({ parent, name }) =>
  switchCase(
    isList,
    () => `${parent}${name}[].`,
    () => `${parent}${name}.`
  );

// The fields of a member, once AWS accepts the member itself
const findInMember = ({
  shapes,
  live,
  inputs,
  accepted,
  name,
  parent,
  depth,
}) =>
  pipe(
    live,
    readMember({ shapes, name }),
    all({
      shapes: () => shapes,
      live: toItem(shapes),
      inputs: () =>
        pipe(
          inputs,
          map(pipe(readMember({ shapes, name }), toItem(shapes))),
          filter(isStructure)
        ),
      accepted: () => accepted,
      parent: toParent({ parent, name }),
      depth: () => depth + 1,
    }),
    findFields
  );

const findMember =
  ({ inputs, ...options }) =>
  (name) =>
    pipe(
      inputs,
      filter(get(["members", name])),
      switchCase(
        isEmpty,
        () => pipe(options, assign({ name: () => name }), toReadOnly),
        pipe(objOf("inputs"), defaultsDeep({ ...options, name }), findInMember)
      )
    );

const canSearch = and(
  pipe(get("live"), isStructure),
  pipe(get("inputs"), isNotEmpty),
  pipe(get("depth"), gt(MAX_DEPTH))
);

const findFields = switchCase(
  canSearch,
  (options) =>
    pipe(options, get("live.members"), keys, flatMap(findMember(options))),
  () => []
);

const findAccepted = (shapes) =>
  pipe(
    flatMap((shape) => findNames({ shapes, shape, depth: 0 })),
    uniq
  );

// The items, the token, and maybe the id of the request and its status
const MAX_PAGE_SIZE = 5;

const isToken = pipe(toLowerCase, isIn(["nexttoken", "nextpagetoken"]));

// The resource reads a list, and finds itself in it: the schema does not tell where
const isListing = and(
  not(get("operations.read.field")),
  pipe(
    get("live.members", {}),
    keys,
    and(some(isToken), pipe(size, gt(MAX_PAGE_SIZE)))
  )
);

// The fields that AWS gives, and that neither create nor update accepts:
// ["TableArn", "GlobalSecondaryIndexes[].IndexStatus"]
// operations: { create: "createTable", read: { method: "describeTable", field: "Table" }, update: "updateTable" }
// AWS may not have the update operation.
export const findReadOnlyFields = ({ shapes, operations }) =>
  pipe(
    operations,
    all({
      live: pipe(get("read"), assign({ shapes: () => shapes }), readOutput),
      create: pipe(
        all({ shapes: () => shapes, method: get("create") }),
        readInput
      ),
      update: pipe(
        all({ shapes: () => shapes, method: get("update") }),
        readInput,
        unless(Boolean, () => ({ members: {} }))
      ),
    }),
    assign({ update: omitIds }),
    ({ live, create, update }) => ({
      shapes,
      operations,
      live,
      inputs: [create, update],
      accepted: pipe([create, update], findAccepted(shapes)),
      parent: "",
      depth: 0,
    }),
    unless(isListing, findFields),
    unless(Array.isArray, () => [])
  );
