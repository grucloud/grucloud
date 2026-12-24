import assert from "assert";
import {
  and,
  assign,
  eq,
  filter,
  filterOut,
  forEach,
  get,
  isEmpty,
  isString,
  not,
  pick,
  pipe,
  pluck,
  reduce,
  set,
  size,
  switchCase,
  tap,
  tryCatch,
  uniq,
  when,
} from "riocuru";
import createLogger from "./logger.js";
const logger = createLogger({ prefix: "ProviderRegistry" });

const checkResource = tap((resource) => {
  assert(resource.name);
  assert(isString(resource.name));
  assert(resource.type);
  assert(resource.spec.groupType);
  assert(resource.spec.providerName);
  logger.debug(`register ${resource.toString()}`);
});

const toGlobalName = ({ spec, group, type, name }) =>
  `${spec.providerName}::${group}::${type}::${name}`;

// Stores a resource by its uri, for this provider and for the other ones.
// A resource which is only listed does not replace the one to deploy.
const makeRegister = ({ resourceMap, state, mapGloblalNameToResource }) =>
  pipe(
    checkResource,
    tap.if(
      not(
        and(
          (resource) => resourceMap.has(resource.toString()),
          get("spec.listOnly")
        )
      ),
      (resource) => {
        resourceMap.set(resource.toString(), resource);
        mapGloblalNameToResource.set(toGlobalName(resource), resource);
        state.tree = undefined;
      }
    )
  );

// Registers the resources, and returns those which cannot be registered yet.
const makeRegisterPass = ({ register }) =>
  filterOut(
    tryCatch(
      pipe(tap(register), () => true),
      () => false
    )
  );

// The name of a resource may come from its dependencies, which may be declared after it:
// try again as long as it registers other resources. What remains is an error.
const makeRegisterPending =
  ({ register, registerPass }) =>
  (resources) =>
    pipe(
      resources,
      registerPass,
      switchCase(
        isEmpty,
        undefined,
        eq(size, size(resources)),
        forEach(register),
        makeRegisterPending({ register, registerPass })
      )
    );

const resourcePath = ({ group, type, name }) =>
  pipe([group, type, name], filterOut(isEmpty));

const buildTree = reduce(
  (tree, resource) =>
    pipe(
      tree,
      set(resourcePath(resource), () => resource)
    ),
  {}
);

// The target resources of a provider.
// They are stored once, by uri: the other views are computed from it.
export const createRegistry = pipe(
  pick(["mapGloblalNameToResource"]),
  assign({
    // The resources in the order of their declaration, before they have a name
    declared: () => new Set(),
    resourceMap: () => new Map(),
    state: () => ({ tree: undefined }),
  }),
  assign({
    register: makeRegister,
    targetResourcesAdd: ({ declared }) =>
      tap((resource) => {
        declared.add(resource);
      }),
    getTargetResources:
      ({ resourceMap }) =>
      () =>
        [...resourceMap.values()],
  }),
  assign({
    registerPass: makeRegisterPass,
    // { Compute: { Disk: { "my-disk": resource } } }, read for each dependency: kept until the next change
    getResourcesTree: ({ state, getTargetResources }) =>
      pipe(
        () => state.tree,
        when(
          isEmpty,
          pipe(
            getTargetResources,
            buildTree,
            tap((tree) => {
              state.tree = tree;
            })
          )
        )
      ),
    getResourcesByType:
      ({ getTargetResources }) =>
      ({ type, group }) =>
        pipe(
          tap(() => {
            assert(type);
          }),
          getTargetResources,
          filter(eq(get("groupType"), `${group}::${type}`))
        )(),
    getTargetGroupTypes: ({ getTargetResources }) =>
      pipe(() => getTargetResources(), pluck("groupType"), uniq),
  }),
  assign({
    registerDeclared: ({ declared, ...registry }) =>
      pipe(() => [...declared], makeRegisterPending(registry)),
  }),
  pick([
    "targetResourcesAdd",
    "registerDeclared",
    "getTargetResources",
    "getResourcesTree",
    "getResourcesByType",
    "getTargetGroupTypes",
  ])
);
