import assert from "assert";
import {
  all,
  and,
  append,
  assign,
  callProp,
  eq,
  every,
  filter,
  filterOut,
  find,
  flatMap,
  flatten,
  get,
  groupBy,
  identity,
  isEmpty,
  isIn,
  isObject,
  isString,
  map,
  not,
  or,
  pipe,
  size,
  switchCase,
  tap,
  unless,
} from "riocuru";
import createLogger from "./logger.js";
import {
  buildGraph,
  buildProviderFrame,
  formatNamespace,
  formatNodeName,
} from "./GraphCommon.js";
const logger = createLogger({ prefix: "Graph" });

const NamespacesHide = ["kube-system", "kube-public", "kube-node-lease"];

const ResourceTypesHide = ["Namespace"];

const defaultTypesExclude = ["IAM"];

const matchesAny = (list) =>
  or(
    pipe(get("group"), isIn(list)),
    pipe(get("type"), isIn(list)),
    pipe(get("groupType"), isIn(list))
  );

const excludeResources = (list = []) => filterOut(matchesAny(list));

const computeTypesExclude =
  (lives) =>
  ({ includeAll, typesExclude = [] } = {}) =>
    pipe(
      typesExclude,
      unless(
        or(
          () => includeAll,
          pipe(
            () => lives,
            flatMap(get("results")),
            flatMap(get("resources")),
            filterOut(isEmpty),
            every(matchesAny(defaultTypesExclude))
          )
        ),
        append(defaultTypesExclude)
      )
    );

const matchId = (idToMatch) =>
  pipe(
    tap(() => {
      assert(idToMatch);
    }),
    get("id"),
    tap((id) => {
      assert(id);
    }),
    eq(callProp("toUpperCase"), idToMatch.toUpperCase())
  );

const nodeNameFromResource = (resource) => resource.name ?? resource.id;

const buildBox = ({ namespace }) =>
  pipe(
    tap(({ id }) => {
      assert(id, `no id`);
    }),
    all({
      id: (resource) =>
        `${resource.type}::${namespace}::${nodeNameFromResource(resource)}`,
      type: get("groupType"),
      name: pipe(nodeNameFromResource, formatNodeName),
    })
  );

const buildNamespaceFrame = ([key, resources]) =>
  pipe(key, formatNamespace, (namespace) => ({
    title: namespace,
    boxes: resources.map(buildBox({ namespace })),
  }));

//TODO
const resourceNameFilterDefault = pipe(
  get("name"),
  tap((name) => {
    assert(name);
    assert(name.startsWith);
  }),
  and(
    //({ name }) => !name.startsWith("kube"),
    not(callProp("startsWith", "system"))
    //({ name }) => !name.startsWith("default"),
  )
);

const filterResources =
  ({
    namespacesHide = NamespacesHide,
    resourceTypesHide = ResourceTypesHide,
    resourceNameFilter = resourceNameFilterDefault,
    typesExclude = [],
  }) =>
  (resources) =>
    pipe(
      () => resources,
      filterOut(isEmpty),
      excludeResources(typesExclude),
      filter(
        and(
          get("show"),
          pipe(get("namespace"), not(isIn(namespacesHide))),
          pipe(get("type"), not(isIn(resourceTypesHide))),
          resourceNameFilter
        )
      ),
      tap((filteredResources) => {
        logger.debug(
          `filterResources filtered #resources ${size(resources)} to ${size(
            filteredResources
          )}`
        );
      })
    )();

const buildFrameLive = ({ providerName, results, options }) =>
  pipe(
    tap(() => {
      assert(providerName);
      assert(Array.isArray(results));
    }),
    () => results,
    flatMap(get("resources")),
    filterOut(isEmpty),
    filterResources(options),
    groupBy("namespace"),
    Array.from,
    map(buildNamespaceFrame),
    all({ providerName: () => providerName, frames: identity }),
    buildProviderFrame
  )();

const findNamespace = ({ type, id, resources }) =>
  pipe(() => resources, find(matchId(id)), get("namespace"), formatNamespace)();

const buildNodeFrom = ({ type, namespaceFrom, idFrom, nameFrom }) =>
  `${type}::${formatNamespace(namespaceFrom)}::${nameFrom ?? idFrom}`;

const buildNodeToId = ({ dependency, idTo, nameTo, resources }) =>
  `${dependency.type}::${findNamespace({
    type: dependency.type,
    id: idTo,
    resources,
  })}::${nameTo ?? idTo}`;

const associationIdString = ({
  type,
  namespace: namespaceFrom,
  idFrom,
  idTo,
  nameFrom,
  nameTo,
  dependency,
  resources,
}) =>
  pipe(
    tap(() => {
      assert(idTo);
      assert(nameFrom);
      assert(nameTo);
      // logger.debug(
      //   `associationIdString ${JSON.stringify({
      //     nameFrom,
      //     nameTo,
      //     type,
      //     namespaceFrom,
      //     idFrom,
      //     idTo,
      //   })}`
      // );
    }),
    () => resources,
    switchCase(
      pipe(find(matchId(idTo)), get("show")),
      pipe(
        all({
          from: pipe(
            () => ({ type, namespaceFrom, idFrom, nameFrom }),
            buildNodeFrom
          ),
          to: pipe(
            () => ({
              dependency,
              resources,
              idTo,
              nameTo,
            }),
            buildNodeToId
          ),
        })
      ),
      pipe(
        tap(() => {
          console.error(`Ignore ${nameFrom} ${nameTo}`);
        }),
        () => undefined
      )
    )
  )();

const associationIdObject = ({
  type,
  idFrom,
  nameFrom,
  namespaceFrom,
  dependencyId,
  dependency,
  resources,
}) =>
  pipe(
    () => resources,
    switchCase(
      pipe(
        find(
          and(
            eq(get("name"), dependencyId.name),
            eq(get("namespace"), formatNamespace(dependencyId.namespace))
          )
        ),
        get("show")
      ),
      all({
        from: pipe(
          () => ({ type, namespaceFrom, idFrom, nameFrom }),
          buildNodeFrom
        ),
        to: () =>
          `${dependency.type}::${formatNamespace(dependencyId.namespace)}::${
            dependencyId.name
          }`,
      }),
      undefined
    )
  );

const getResourceByType = ({ resourcesPerType, groupType }) =>
  pipe(
    () => resourcesPerType,
    find(eq(get("groupType"), groupType)),
    get("resources")
  )();

const buildGraphAssociationLive = ({ resourcesPerType, options }) =>
  pipe(
    tap(() => {
      //logger.debug(`buildGraphAssociationLive`);
      assert(Array.isArray(resourcesPerType));
    }),
    () => resourcesPerType,
    flatMap(get("resources")),
    filterResources(options),
    filter(pipe(get("dependencies"), not(isEmpty))),
    flatMap(
      ({ providerName, type, group, namespace, id, name, dependencies }) =>
        pipe(
          tap(() => {
            // logger.debug(
            //   `buildGraphAssociationLive ${providerName}, type ${type}, name: ${name}, namespace: ${namespace}, #dependencies ${size(
            //     dependencies
            //   )}, id, ${id}`
            // );
            assert(id);
            assert(name);
          }),
          () => dependencies,
          excludeResources(options.typesExclude),
          map((dependency) =>
            pipe(
              tap(() => {
                assert(dependency.type);
                assert(dependency.groupType);
                // logger.debug(
                //   `dependency type ${dependency.type}, #ids ${size(
                //     dependency.ids
                //   )}`
                // );
              }),
              () => dependency,
              get("ids", []),
              filterOut(isEmpty),
              map(
                switchCase(
                  isString,
                  (idTo) =>
                    pipe(
                      () => resourcesPerType,
                      find(eq(get("groupType"), dependency.groupType)),
                      get("resources"),
                      find(matchId(idTo)),
                      tap.if(isEmpty, () => {
                        console.error(
                          `no resource for id: ${idTo}, type: ${dependency.groupType}, from ${name}, type: ${type}`
                        );
                      }),
                      get("name"),
                      switchCase(
                        isEmpty,
                        undefined,
                        pipe(
                          (nameTo) => ({
                            options,
                            type,
                            idFrom: id,
                            nameFrom: name,
                            idTo,
                            nameTo,
                            namespace,
                            dependency,
                            resources: getResourceByType({
                              resourcesPerType,
                              groupType: dependency.groupType,
                            }),
                          }),
                          associationIdString
                        )
                      )
                    )(),
                  isObject,
                  (dependencyId) =>
                    associationIdObject({
                      options,
                      type,
                      idFrom: id,
                      nameFrom: name,
                      namespaceFrom: namespace,
                      dependency,
                      dependencyId,
                      resources: getResourceByType({
                        resourcesPerType,
                        groupType: dependency.groupType,
                      }),
                    })(),
                  (dependencyId) => {
                    assert(
                      false,
                      `dependencyId not valid: ${JSON.stringify({
                        type,
                        namespace,
                        id,
                        dependencyId,
                      })}`
                    );
                  }
                )
              )
            )()
          )
        )()
    ),
    flatten,
    filterOut(isEmpty)
  )();

export const buildGraphLive = ({ lives, options }) =>
  pipe(
    options,
    assign({ typesExclude: computeTypesExclude(lives) }),
    all({
      options: identity,
      frames: (resolvedOptions) =>
        lives.map(({ providerName, results }) =>
          buildFrameLive({ providerName, results, options: resolvedOptions })
        ),
      arrows: (resolvedOptions) =>
        lives.flatMap(({ results }) =>
          buildGraphAssociationLive({
            resourcesPerType: results,
            options: resolvedOptions,
          })
        ),
    }),
    buildGraph
  );
