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
  values,
} from "riocuru";
import createLogger from "./logger.js";
import {
  formatNodeName,
  formatNamespace,
  buildSubGraphClusterNamespace,
  buildSubGraphClusterProvider,
  buildGraphRootLabel,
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

const buildNode =
  ({
    namespace,
    options: {
      cluster: { node },
    },
  }) =>
  (resource) =>
    pipe(
      tap(() => {
        assert(resource.id, `no id`);
      }),
      () =>
        `"${resource.type}::${namespace}::${nodeNameFromResource(
          resource
        )}" [label=<
  <table color='${node.color}' border="0">
     <tr><td align="text"><FONT color='${node.type.fontColor}' POINT-SIZE="${
          node.type.pointSize
        }"><B>${resource.groupType}</B></FONT><br align="left" /></td></tr>
     <tr><td align="text"><FONT color='${node.name.fontColor}' POINT-SIZE="${
          node.name.pointSize
        }">${formatNodeName({
          name: nodeNameFromResource(resource),
        })}</FONT><br align="left" /></td></tr>
  </table>>];\n`
    )();

const buildSubGraph = ({ providerName, options, namespace, resources }) =>
  pipe(
    tap(() => {
      assert(options);
    }),
    () => resources,
    map(buildNode({ namespace, options })),
    callProp("join", "\n"),
    buildSubGraphClusterNamespace({ namespace, providerName, options })
  )();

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

const buildSubGraphLive = ({ providerName, resourcesPerType, options }) =>
  pipe(
    tap(() => {
      //logger.debug(`buildSubGraphLive ${providerName}`);
      assert(providerName);
      assert(Array.isArray(resourcesPerType));
    }),
    () => resourcesPerType,
    flatMap(get("resources")),
    filterOut(isEmpty),
    filterResources(options),
    groupBy("namespace"),
    map.entries(([namespace, resources]) => [
      namespace,
      buildSubGraph({
        providerName,
        options,
        namespace: formatNamespace(namespace),
        resources,
      }),
    ]),
    values,
    switchCase(
      isEmpty,
      "",
      pipe(
        callProp("join", "\n"),
        buildSubGraphClusterProvider({ options, providerName })
      )
    )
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
  options: { edge },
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
          nodeFrom: pipe(
            () => ({ type, namespaceFrom, idFrom, nameFrom }),
            buildNodeFrom
          ),
          nodeTo: pipe(
            () => ({
              dependency,
              resources,
              idTo,
              nameTo,
            }),
            buildNodeToId
          ),
        }),
        ({ nodeFrom, nodeTo }) =>
          `"${nodeFrom}" -> "${nodeTo}" [color="${edge.color}"];`
      ),
      pipe(
        tap(() => {
          console.error(`Ignore ${nameFrom} ${nameTo}`);
        }),
        () => ""
      )
    )
  )();

const associationIdObject = ({
  options: { edge },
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
      pipe(
        () => ({
          nodeFrom: `"${buildNodeFrom({
            type,
            namespaceFrom,
            idFrom,
            nameFrom,
          })}"`,
          nodeTo: `"${dependency.type}::${formatNamespace(
            dependencyId.namespace
          )}::${dependencyId.name}"`,
        }),
        ({ nodeFrom, nodeTo }) =>
          `${nodeFrom} -> ${nodeTo} [color="${edge.color}"];`,
        tap((xx) => {
          logger.debug(``);
        })
      ),
      ""
    ),
    tap((xxx) => {
      logger.debug(``);
    })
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
                        "",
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
    callProp("join", "\n")
  )();

export const buildGraphLive = ({ lives, options }) =>
  pipe(
    options,
    assign({ typesExclude: computeTypesExclude(lives) }),
    (resolvedOptions) => `digraph graphname {
  ${buildGraphRootLabel({ options: resolvedOptions })}

  # Nodes
  ${pipe(
    lives,
    map(({ providerName, results }) =>
      buildSubGraphLive({
        providerName,
        resourcesPerType: results,
        options: resolvedOptions,
      })
    ),
    callProp("join", "\n")
  )}
  # Association
  ${pipe(
    lives,
    map(({ results }) =>
      buildGraphAssociationLive({
        resourcesPerType: results,
        options: resolvedOptions,
      })
    ),
    callProp("join", "\n")
  )}
}`
  );
