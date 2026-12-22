import assert from "assert";
import {
  all,
  and,
  append,
  assign,
  callProp,
  defaultsDeep,
  eq,
  filter,
  filterOut,
  find,
  flatMap,
  get,
  identity,
  includes,
  isEmpty,
  isObject,
  isString,
  map,
  noop,
  not,
  or,
  pipe,
  prepend,
  reduce,
  size,
  some,
  switchCase,
  tap,
  uniq,
  unless,
  when,
} from "riocuru";
import createLogger from "./logger.js";
const logger = createLogger({ prefix: "ProviderCommon" });

const PlanDirection = {
  UP: 1,
  DOWN: -1,
};

export const addErrorToResults = pipe(
  tap((results) => {
    assert(Array.isArray(results));
  }),
  all({
    error: some(get("error")),
    results: identity,
  })
);

export const assignErrorToObject = pipe(
  tap((obj) => {
    assert(isObject(obj));
  }),
  assign({ error: some(get("error")) })
);

const displayType = ({ group, type }) =>
  pipe(group, switchCase(isEmpty, "", append("::")), append(type));

const notAvailable = pipe(
  tap(({ field }) => {
    assert(field);
  }),
  ({ name, field }) => `<< ${field} of ${name} not available yet >>`
);

export const hasResultError = some(get("error"));
export const nextStateOnError = switchCase(identity, "ERROR", "DONE");

export const isValidPlan = not(isEmpty);

export const mergeConfig = ({ configDefault = {}, config, configs = [] }) =>
  pipe(
    () => [...configs, config],
    filter(identity),
    callProp("reverse"),
    reduce(
      (acc, config) => pipe(() => config(acc), defaultsDeep(acc))(),
      configDefault
    ),
    defaultsDeep(configDefault)
  )();

// eslint-disable-next-line riocuru/no-multiple-params
export const getField = ({ resource = {}, live } = {}, field) =>
  pipe(live, get(field, notAvailable({ name: resource.name, field })));

const isTypesMatch = ({ typeToMatch }) =>
  switchCase(
    isEmpty,
    true,
    some((type) => isTypeMatch({ type, typeToMatch }))
  );

const isTypeMatch = pipe(
  or(
    ({ type, typeToMatch }) => new RegExp(`^${type}`, "i").test(typeToMatch),
    ({ type, groupTypeToMatch }) =>
      new RegExp(`^${type}`, "i").test(groupTypeToMatch)
  )
);

const findDependentType =
  ({ groupTypesAcc, specs }) =>
  (groupType) =>
    pipe(
      tap(() => {
        assert(isString(groupType));
        assert(Array.isArray(groupTypesAcc));
        // logger.debug(`findDependentType ${groupType} ${size(groupTypesAcc)}`);
        //assert(!includes(groupType)(groupTypesAcc));
      }),
      pipe(
        () => specs,
        find(eq(get("groupType"), groupType)),
        get("dependsOnList", []),
        filterOut(eq(identity, groupType)),
        // tap((groupTypes) => {
        //   logger.debug("groupType", groupType, `, groupTypes: ${groupTypes}`);
        // }),
        (groupTypes) =>
          pipe(
            () => groupTypes,
            filterOut((groupType) =>
              pipe(
                () => groupTypesAcc,
                // tap(() => {
                //   logger.debug(
                //     `AA ${groupType} ${size(groupTypesAcc)}, ${groupTypesAcc}`
                //   );
                // }),
                some(eq(identity, groupType))
                // tap.if(identity, (params) => {
                //   logger.debug("reject ", groupType);
                // }),
              )()
            ),
            (groupTypes) =>
              pipe(
                () => groupTypes,
                // tap((params) => {
                //   logger.debug(
                //     `BB ${groupType} #groupTypesAcc ${size(
                //       groupTypesAcc
                //     )}, #groupTypes ${size(groupTypes)}`
                //   );
                // }),
                flatMap(
                  findDependentType({
                    groupTypesAcc: [...groupTypesAcc, ...groupTypes],
                    specs,
                  })
                )
              )(),
            prepend(groupType)
          )()
      )
      // ]),
    )();

const findDependentTypes = ({ groupTypes, specs }) =>
  pipe(
    tap((params) => {
      assert(specs);
    }),
    () => groupTypes,
    flatMap(findDependentType({ groupTypesAcc: [], specs })),
    uniq
  )();

//TODO targetTypes => targetGroupTypes
const filterByType =
  ({ types = [], groups = [], targetTypes }) =>
  (specs) =>
    pipe(
      tap(() => {
        logger.debug(
          `filterByType inputs #specs ${size(specs)}, #targetTypes ${size(
            targetTypes
          )}, #types ${size(types)}, #groups ${size(groups)}`
        );
        assert(Array.isArray(specs));
      }),
      () => specs,
      filter((spec) =>
        pipe(
          () => types,
          when(isEmpty, () => targetTypes),
          tap((params) => {
            assert(spec.groupType);
            assert(spec.type);
          }),
          switchCase(
            or(
              isEmpty,
              pipe(
                (groupTypes) => ({ groupTypes, specs }),
                findDependentTypes,
                tap((dependentTypes) => {
                  assert(dependentTypes);
                }),
                includes(spec.groupType)
              )
            ),
            true,
            isTypesMatch({
              typeToMatch: spec.type,
              groupTypeToMatch: spec.groupType,
            })
          )
        )()
      )
    )();

const displayClientsType = pipe(map(displayType), callProp("join", ", "));

const findClientByGroupType = (specs) => (groupType) =>
  pipe(
    tap(() => {
      assert(Array.isArray(specs));
      assert(groupType);
    }),
    () => specs,
    find(eq(get("groupType"), groupType))
  )();

const findClientDependencies =
  ({ specs }) =>
  (spec) =>
    pipe(
      tap(() => {
        assert(specs);
        assert(spec);
        // logger.debug(
        //   `findClientDependencies groupType: ${spec.groupType}, #specs ${size(
        //     specs
        //   )}`
        // );
      }),
      () => specs,
      get("dependsOnList", []),
      filterOut(eq(identity, spec.groupType)),
      map(findClientByGroupType(specs)),
      filterOut(isEmpty),
      flatMap(findClientDependencies({ specs })),
      prepend(spec)
    )();

const addDependentClients = (specsAll) => (specs) =>
  pipe(
    tap(() => {
      assert(specs);
      assert(specsAll);
      // logger.debug(
      //   `addDependentClients #specsAll ${size(specsAll)}, #specs ${size(specs)}`
      // );
    }),
    () => specs,
    flatMap(findClientDependencies({ specs: specsAll })),
    filterOut(isEmpty),
    uniq
  )();

export const filterReadClient =
  ({ options: { types, all, group: groups } = {}, targetTypes }) =>
  (specs) =>
    pipe(
      tap(() => {
        assert(targetTypes);
        // logger.debug(
        //   `filterReadClient types: ${types}, all: ${all}, #specs ${size(
        //     specs
        //   )}, #targets: ${size(targetTypes)}, groups:${groups} `
        // );
      }),
      () => specs,
      filterOut(get("isHide")),
      unless(() => all, filterByType({ types, groups, all, targetTypes })),
      addDependentClients(specs)
    )();

export const filterReadWriteClient =
  ({ options: { types, groups, all } = {}, targetTypes }) =>
  (specs) =>
    pipe(
      tap(() => {
        assert(targetTypes);
        logger.info(
          `filterReadWriteClient types: ${types}, all: ${all}, #clients ${size(
            specs
          )}`
        );
      }),
      () => specs,
      unless(() => all, filterByType({ types, all, targetTypes })),
      filter(and(not(get("singleton")), not(get("listOnly")))),
      tap((specs) => {
        logger.info(
          `filterReadWriteClient ${types}, result #clients ${size(
            specs
          )}, ${displayClientsType(specs)}`
        );
      }),
      addDependentClients(specs)
    )();

const setCompleted = ({ state, uri, spinnies, spinnerMap, displayText }) =>
  pipe(
    state,
    assign({ completed: () => state.completed + 1 }),
    tap((newState) => {
      spinnies.update(uri, {
        text: displayText(newState),
        color: "cyanBright",
        status: "spinning",
      });
      spinnerMap.set(uri, { state: newState });
    }),
    get("completed"),
    tap.if(eq(identity, state.total), () => {
      spinnies.succeed(uri);
      spinnerMap.delete(uri);
    })
  );

export const contextFromResource = pipe(
  tap(({ operation, resource }) => {
    assert(operation);
    assert(resource);
    assert(resource.type);
    assert(
      resource.providerName,
      `missing provider in resource: ${JSON.stringify(resource)}`
    );
  }),
  ({ operation, resource: { type, group, providerName } }) => ({
    type,
    group,
    uri: `${providerName}::${operation}::${displayType({ group, type })}`,
  }),
  assign({
    displayText: ({ group, type, uri }) =>
      pipe(
        tap((state) => {
          assert(state, `no state for ${uri}`);
        }),
        (state) =>
          `${displayType({ group, type })} ${state.completed}/${state.total}`
      ),
  }),
  ({ uri, displayText }) => ({
    uri,
    displayText,
    onErrorDefault: noop,
    onDone: ({ state, spinnerMap, spinnies }) => {
      assert(state, `no state for ${uri}`);

      setCompleted({ state, uri, spinnies, spinnerMap, displayText });
    },
  })
);

export const contextFromClient = pipe(
  tap(({ spec, title }) => {
    assert(spec, "spec");
    assert(spec.providerName);
    assert(spec.type, "client.spec.type");
    assert(title, "title");
  }),
  ({ spec: { type, providerName, group }, title }) => ({
    type,
    providerName,
    group,
    title,
    uri: `${providerName}::${title}`,
  }),
  assign({
    displayText: ({ title, uri }) =>
      pipe(
        tap((state) => {
          assert(state, `no state for ${uri}`);
        }),
        (state) => `${title} ${state.completed}/${state.total}`,
        tap((text) => {
          logger.debug(`contextFromClient ${text}`);
        })
      ),
  }),
  ({ type, providerName, group, title, uri, displayText }) => ({
    hide: true,
    uri: `${providerName}::${title}::${displayType({ group, type })}`,
    displayText: pipe(() => ({ group, type }), displayType),
    onDone: ({ spinnerMap, spinnies }) =>
      pipe(
        () => spinnerMap.get(uri),
        tap((context) => {
          assert(context, `no context for ${uri}`);
          assert(context.state);
        }),
        ({ state }) => ({ state, uri, spinnies, spinnerMap, displayText }),
        setCompleted
      )(),
  })
);

const contextFromProvider = pipe(
  tap(({ providerName }) => {
    assert(providerName);
  }),
  ({ providerName }) => ({
    uri: providerName,
    displayText: () => providerName,
  })
);

export const providerRunning = ({ onStateChange, providerName }) =>
  tap(() =>
    onStateChange({
      context: contextFromProvider({ providerName }),
      nextState: "RUNNING",
    })
  );

export const contextFromProviderInit = pipe(
  tap(({ providerName }) => {
    assert(providerName);
  }),
  ({ providerName }) => ({
    uri: `${providerName}::start`,
    displayText: () => "Initialising",
  })
);

export const contextFromResourceType = pipe(
  tap(({ operation, resourcesPerType }) => {
    assert(operation);
    assert(Array.isArray(resourcesPerType.resources), "Array.isArray(resources)");
  }),
  ({ operation, resourcesPerType: { provider, type, group, resources } }) => ({
    uri: `${provider}::${operation}::${displayType({ group, type })}`,
    displayText: (state) =>
      `${displayType({ group, type })} ${state.completed}/${state.total}`,
    state: { completed: 0, total: resources.length },
  })
);

export const contextFromPlanner = pipe(
  tap(({ providerName, title }) => {
    assert(providerName);
    assert(title);
  }),
  ({ providerName, title, total = 0 }) => ({
    title,
    total,
    uri: `${providerName}::${title}`,
  }),
  ({ uri, title, total }) => ({
    uri,
    state: { completed: 0, total },
    displayText: pipe(
      tap((state) => {
        assert(state, `no state for ${uri}`);
      }),
      switchCase(
        () => total,
        ({ completed, total }) => `${title} ${completed}/${total}`,
        title
      )
    ),
  })
);

export const contextFromHook = pipe(
  tap(({ providerName, hookType, hookName }) => {
    assert(providerName);
    assert(hookType);
    assert(hookName);
  }),
  ({ providerName, hookType, hookName }) => ({
    uri: `${providerName}::${hookName}::${hookType}`,
    displayText: () => `${hookName}::${hookType}`,
  })
);

export const contextFromHookAction = pipe(
  tap(({ providerName, hookType, hookName, name }) => {
    assert(providerName);
    assert(hookType);
    assert(hookName);
    assert(name);
  }),
  ({ providerName, hookType, hookName, name }) => ({
    uri: `${providerName}::${hookName}::${hookType}::${name}`,
    displayText: () => name,
  })
);

// Global Hooks
export const contextFromHookGlobal = pipe(
  tap(({ hookType }) => {
    assert(hookType);
  }),
  ({ hookType }) => ({
    uri: `hookGlobal::${hookType}`,
    displayText: () => `hook::${hookType}`,
  })
);

export const contextFromHookGlobalInit = pipe(
  tap(({ hookType }) => {
    assert(hookType);
  }),
  () => ({
    uri: `hookGlobal::init`,
    displayText: () => "Initialising",
  })
);

export const contextFromHookGlobalAction = pipe(
  tap(({ hookType, name }) => {
    assert(hookType);
    assert(name);
  }),
  ({ hookType, name }) => ({
    uri: `hookGlobal::${hookType}::${name}`,
    displayText: () => name,
  })
);

// TODO add param to throw
export const createGetResource = ({ mapGloblalNameToResource }) =>
  pipe(
    tap(({ providerName, type, name }) => {
      assert(providerName);
      assert(isString(providerName));
      assert(type);
      assert(name);
      assert(isString(name));
    }),
    ({ providerName, group, type, name }) =>
      `${providerName}::${group}::${type}::${name}`,
    (uri) =>
      pipe(
        () => mapGloblalNameToResource.get(uri),
        tap.if(isEmpty, () => {
          assert(true);
          //   logger.info(
          //     `no resource for ${uri}, available resources:\n${[
          //       ...mapGloblalNameToResource.keys(),
          //     ].join("\n")} )}`
          //   );
        })
      )()
  );

export {
  PlanDirection,
  displayType,
  notAvailable,
  isTypesMatch,
  isTypeMatch,
  contextFromProvider,
};
