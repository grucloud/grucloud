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
  keys,
  last,
  map,
  not,
  objOf,
  pipe,
  split,
  switchCase,
  toLowerCase,
  unless,
  when,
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

const readInput = ({ shapes, method }) =>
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

const isIn = (shape) => (name) => pipe(shape, get(["members", name]));

// A field which update requires, and which create does not have, is the id of the resource
const omitIds = ({ create, update }) =>
  pipe(
    update,
    get("members"),
    Object.entries,
    filterOut(and(isRequired, not(pipe(first, isIn(create))))),
    Object.fromEntries,
    objOf("members")
  );

// A structure may contain itself
const MAX_DEPTH = 5;

const readMember = ({ shapes, name }) =>
  followTarget({ shapes, path: ["members", name] });

const toParent = ({ parent, name }) =>
  switchCase(
    isList,
    () => `${parent}${name}[].`,
    () => `${parent}${name}.`
  );

// The fields of a member, once AWS accepts the member itself
const findInMember = ({ shapes, live, inputs, name, parent, depth }) =>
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
        () => [`${options.parent}${name}`],
        pipe(objOf("inputs"), defaultsDeep({ ...options, name }), findInMember)
      )
    );

const canSearch = and(
  pipe(get("live"), isStructure),
  pipe(get("inputs"), not(isEmpty)),
  pipe(get("depth"), gt(MAX_DEPTH))
);

const findFields = switchCase(
  canSearch,
  (options) =>
    pipe(options, get("live.members"), keys, flatMap(findMember(options))),
  () => []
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
      live,
      inputs: [create, update],
      parent: "",
      depth: 0,
    }),
    findFields
  );
