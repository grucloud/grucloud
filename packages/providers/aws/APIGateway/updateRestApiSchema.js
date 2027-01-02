import assert from "node:assert";
import {
  all,
  assign,
  eq,
  filter,
  filterOut,
  first,
  flatMap,
  get,
  isDeepEqual,
  isEmpty,
  isIn,
  keys,
  map,
  or,
  pipe,
  pluck,
  some,
  switchCase,
  tap,
  unless,
  startsWith,
  toUpperCase,
  difference,
} from "riocuru";
import { listAll } from "../paging.js";

// Updates the schema of an existing API.
//
// putRestApi with mode "overwrite" resets what the schema does not have: the resource policy,
// the request validators, the gateway responses ...
// Mode "merge" keeps them, but removes nothing: the methods which changed, and what is no longer
// in the schema are deleted here.
// The stages keep serving their deployment meanwhile, until the next one is created.
//
// Each step gets { endpoint, restApiId, schema, target, live, resourceIds }
// - schema: what is sent to AWS
// - target and live: the schemas which were compared, without the default values

const toHttpMethod = switchCase(
  eq("x-amazon-apigateway-any-method"),
  "ANY",
  toUpperCase
);

const pathsOf = get("paths", {});
const modelsOf = get("components.schemas", {});
const authorizersOf = get("components.securitySchemes", {});

// { "/pets": "abc123" }
const fetchResourceIds = ({ endpoint, restApiId }) =>
  pipe(
    { restApiId, limit: 500 },
    listAll({ list: endpoint().getResources, getParam: "items" }),
    map(({ path, id }) => [path, id]),
    Object.fromEntries
  );

const isSameMethod = ({ path, key, method, target }) =>
  pipe(target, pathsOf, get([path, key]), isDeepEqual(method));

const listMethods = pipe(
  pathsOf,
  Object.entries,
  flatMap(([path, methods]) =>
    pipe(
      methods,
      Object.entries,
      map(([key, method]) => ({ path, key, method }))
    )
  )
);

// The new and the changed ones are created by putRestApi.
const deleteChangedMethods = ({
  endpoint,
  restApiId,
  resourceIds,
  target,
  live,
}) =>
  pipe(
    live,
    listMethods,
    map(assign({ target: () => target })),
    filterOut(isSameMethod),
    map(({ path, key }) => ({
      restApiId,
      resourceId: resourceIds[path],
      httpMethod: toHttpMethod(key),
    })),
    map.series(endpoint().deleteMethod)
  );

const isUnder = (parent) => startsWith(`${parent}/`);

// "/pets" is needed by "/pets/{petId}"
const isNeededBy = (paths) => (path) =>
  pipe(paths, some(or(eq(path), isUnder(path))));

// AWS deletes the children with their parent.
const keepParents = (paths) =>
  pipe(
    paths,
    filterOut((path) =>
      pipe(
        paths,
        some((parent) => isUnder(parent)(path))
      )
    )
  );

const deleteRemovedPaths = ({ endpoint, restApiId, resourceIds, schema }) =>
  pipe(
    resourceIds,
    keys,
    filterOut(or(eq("/"), isNeededBy(keys(pathsOf(schema))))),
    keepParents,
    map((path) => ({ restApiId, resourceId: resourceIds[path] })),
    map.series(endpoint().deleteResource)
  );

const mergeSchema = ({ endpoint, ...input }) =>
  pipe(
    input,
    all({
      restApiId: get("restApiId"),
      mode: () => "merge",
      body: pipe(get("schema"), JSON.stringify),
    }),
    endpoint().putRestApi
  );

// The entries of live which target does not have
const removedEntries = ({ select, target, live }) =>
  pipe(
    live,
    select,
    Object.entries,
    filterOut(([name]) => Object.hasOwn(select(target), name))
  );

const isUsedByOther =
  (models) =>
  ([name]) =>
    pipe(
      models,
      filterOut(pipe(first, eq(name))),
      some(([, model]) =>
        JSON.stringify(model).includes(`"#/components/schemas/${name}"`)
      )
    );

// A model which is used by another one cannot be deleted: "Pets" goes before "Pet".
const deleteModels =
  ({ deleteModel }) =>
  (models) =>
    pipe(
      models,
      filterOut(isUsedByOther(models)),
      tap(map.series(([modelName]) => deleteModel(modelName))),
      unless(isEmpty, (deleted) =>
        pipe(models, difference(deleted), deleteModels({ deleteModel }))
      )
    );

const deleteRemovedModels = ({ endpoint, restApiId, target, live }) =>
  pipe(
    { select: modelsOf, target, live },
    removedEntries,
    deleteModels({
      deleteModel: (modelName) =>
        endpoint().deleteModel({ restApiId, modelName }),
    })
  );

const deleteRemovedAuthorizers = ({ endpoint, restApiId, target, live }) =>
  pipe(
    { select: authorizersOf, target, live },
    removedEntries,
    pluck(0),
    unless(isEmpty, (names) =>
      pipe(
        { restApiId },
        listAll({ list: endpoint().getAuthorizers, getParam: "items" }),
        filter(pipe(get("name"), isIn(names))),
        map(all({ restApiId: () => restApiId, authorizerId: get("id") })),
        map.series(endpoint().deleteAuthorizer)
      )
    )
  );

export const updateRestApiSchema = pipe(
  tap(({ schema }) => {
    assert(schema, "missing schema");
  }),
  assign({ resourceIds: fetchResourceIds }),
  tap(deleteChangedMethods),
  tap(deleteRemovedPaths),
  tap(mergeSchema),
  tap(deleteRemovedModels),
  tap(deleteRemovedAuthorizers)
);
