import assert from "assert";
import * as riocuru from "riocuru";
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
  forEach,
  get,
  groupBy,
  identity,
  isEmpty,
  isFunction,
  map,
  memoize,
  noop,
  not,
  objOf,
  pick,
  pipe,
  pluck,
  prepend,
  reduce,
  set,
  size,
  switchCase,
  tap,
  tryCatch,
  uniq,
  unless,
  values,
  when,
} from "riocuru";
import { EOL } from "os";
import createLogger from "./logger.js";
import { tos } from "./tos.js";
import { createSpec } from "./SpecDefault.js";
import { convertError, TitleListing, configProviderDefault } from "./Common.js";
import { Lister } from "./Lister.js";
import {
  filterReadClient,
  filterReadWriteClient,
  contextFromClient,
  contextFromProvider,
  contextFromProviderInit,
  createGetResource,
} from "./ProviderCommon.js";
import { ResourceMaker } from "./CoreResource.js";
import { createClient } from "./Client.js";
import { createLives } from "./Lives.js";
import { createHooks } from "./ProviderHooks.js";
import { createPlans } from "./ProviderPlans.js";
import { createRegistry } from "./ProviderRegistry.js";
import { createSpinners } from "./ProviderSpinners.js";
const logger = createLogger({ prefix: "CoreProvider" });

const groupName = switchCase(isEmpty, "", pipe(append(".")));

const createResourceMakers = ({
  specs,
  provider,
  filterResource = identity,
  prefix,
  programOptions,
}) =>
  pipe(
    () => specs,
    filter(filterResource),
    reduce(
      (acc, spec) =>
        pipe(
          acc,
          set(`${groupName(spec.group)}${prefix}${spec.type}`, () =>
            spec[`${prefix}Resource`]({
              provider,
              spec,
              programOptions,
            })
          )
        ),
      {}
    )
  )();

const buildProviderConfig = ({ config = {}, providerName, programOptions }) =>
  pipe(
    () => config,
    defaultsDeep({ providerName }),
    defaultsDeep(programOptions),
    defaultsDeep(configProviderDefault)
  )();

const getListHofDefault = ({ getList, spec }) =>
  tryCatch(
    pipe(
      tap(() => {
        logger.info(`getList ${spec.groupType}`);
        assert(getList);
      }),
      getList,
      tap((items) => {
        assert(Array.isArray(items), JSON.stringify(spec));
      }),
      all({ items: identity, total: size }),
      tap(({ total }) => {
        logger.info(`getList ${spec.groupType} ${total}`);
      })
    ),
    (error, params) =>
      pipe(
        tap(() => {
          logger.error(
            `getList ${spec.groupType}, error: ${JSON.stringify({
              params,
              error,
            })}`
          );
        }),
        () => Promise.reject(error)
      )()
  );

const findSpecByGroupType = ({ type, group }) =>
  pipe(
    find(and(eq(get("type"), type), eq(get("group"), group))),
    tap((spec) => {
      assert(spec, `cannot find type:${type}, group ${group}`);
    })
  );

const docPrefix = ({ providerName, group, type }) =>
  pipe(
    () => `./`,
    when(() => group, append(`${group}/`)),
    append(`${type}.md`)
  )();

const makeGetProgramOptions = ({ programOptions }) =>
  pipe(() => programOptions, defaultsDeep({ workingDirectory: process.cwd() }));

const makeGetLives = ({ state, setLives }) =>
  pipe(() => state.lives, when(isEmpty, pipe(createLives, tap(setLives))));

const makeGetProviderConfig =
  ({ makeConfig, providerName, programOptions }) =>
  () =>
    buildProviderConfig({ config: makeConfig(), providerName, programOptions });

const makeTargetResourcesBuildMap =
  ({
    getSpecs,
    provider,
    getProgramOptions,
    targetResourcesAdd,
    registerDeclared,
  }) =>
  (resourcesSpec = []) =>
    pipe(
      tap(() => {
        assert(resourcesSpec);
      }),
      () => resourcesSpec,
      map(({ type, group, ...other }) =>
        pipe(
          tap(() => {
            assert(type);
            assert(other);
          }),
          getSpecs,
          findSpecByGroupType({ type, group }),
          (spec) => ({
            ...other,
            provider,
            programOptions: getProgramOptions(),
            spec,
          }),
          ResourceMaker,
          targetResourcesAdd
        )()
      ),
      registerDeclared
    )();

const makeGetSpecs = ({ getProviderConfig, fnSpecs }) =>
  memoize({ resolver: () => "k" })(
    pipe(
      getProviderConfig,
      fnSpecs,
      map(createSpec({ config: getProviderConfig() }))
    )
  );

const makeCreateClientFromSpec =
  ({
    getTargetResources,
    getResourcesByType,
    getResource,
    getProviderConfig,
    providerName,
    getListHof,
    getLives,
    getContext,
  }) =>
  (spec) =>
    createClient({
      getTargetResources,
      getResourcesByType,
      getResource,
      spec,
      config: getProviderConfig(),
      providerName,
      getListHof,
      lives: getLives(),
      getContext,
    });

const makeGetClients = ({ getSpecs, createClientFromSpec, filterClient }) =>
  pipe(
    getSpecs,
    map(createClientFromSpec),
    filter(filterClient),
    tap((clients) => {
      logger.debug(`#client ${size(clients)}`);
    })
  );

const makeGetClient =
  ({ getSpecs, createClientFromSpec }) =>
  ({ groupType }) =>
    pipe(
      tap(() => {
        assert(groupType);
      }),
      getSpecs,
      find(eq(get("groupType"), groupType)),
      tap((spec) => {
        assert(spec, `no ${groupType}`);
      }),
      createClientFromSpec
    )();

const makeListTargets =
  ({ getTargetResources }) =>
  () =>
    pipe(
      getTargetResources,
      map(
        pipe(all([callProp("toJSON"), callProp("getLive")]), ([json, data]) =>
          pipe(json, assign({ data: () => data }))
        )
      ),
      filter(get("data")),
      tap((list) => {
        logger.debug(`listTargets ${tos(list)}`);
      })
    )();

const makeListConfig =
  ({ getTargetResources }) =>
  () =>
    pipe(
      getTargetResources,
      map((resource) => ({
        resource: resource.toJSON(),
      })),
      tap((list) => {
        logger.debug(`listConfig ${tos(list)}`);
      })
    )();

const makeValidate = ({ getTargetResources }) =>
  pipe(
    () => getTargetResources(),
    map(
      tryCatch(
        ({ name, getClient }) =>
          tap.if(
            () => getClient().validate,
            () => getClient().validate({ name })
          )(),
        (error, resource) =>
          pipe(
            tap(() => {
              logger.error(
                `validate error for resource ${resource.toString()} ${tos(
                  error
                )}`
              );
            }),
            all({ error, resource: () => resource.toString() })
          )()
      )
    ),
    filter(get("error")),
    tap.if(
      not(isEmpty),
      pipe(
        tap((errors) => {
          logger.error(`validate errors ${tos(errors)}`);
        }),
        (errors) => Promise.reject(errors)
      )
    )
  );

const makeStartBase =
  ({
    providerName,
    start,
    validate,
    createResources,
    provider,
    targetResourcesBuildMap,
    getSpecs,
    getProviderConfig,
    state,
    displayName,
  }) =>
  ({ onStateChange = identity, offline = false } = {}) =>
    tryCatch(
      pipe(
        tap(() => {
          logger.debug(`start ${providerName}`);
        }),
        tap(
          pipe(
            all({
              context: pipe(() => ({ providerName }), contextFromProviderInit),
              nextState: "RUNNING",
            }),
            onStateChange
          )
        ),
        unless(() => offline, start),
        tap(
          pipe(
            validate,
            tap(
              pipe(
                (result) => ({
                  context: contextFromProviderInit({ providerName }),
                  nextState: "DONE",
                  result,
                }),
                onStateChange
              )
            ),
            () => createResources,
            unless(
              isEmpty,
              pipe(
                flatMap((cr) =>
                  pipe(
                    tap(() => {
                      assert(
                        isFunction(cr),
                        "createResources should be a function"
                      );
                    }),
                    () => ({ provider, riocuru }),
                    cr
                  )()
                ),
                filterOut(isEmpty),
                targetResourcesBuildMap
              )
            ),
            unless(
              () => offline,
              pipe(
                getSpecs,
                forEach(
                  when(get("setup"), (spec) =>
                    pipe(
                      all({ config: () => getProviderConfig() }),
                      spec.setup,
                      (result = {}) => {
                        state.context = {
                          ...state.context,
                          ...result,
                        };
                      }
                    )()
                  )
                )
              )
            )
          )
        )
      ),
      pipe(
        tap((error) => {
          logger.error(`start error ${tos(convertError({ error }))}`);
          onStateChange({
            context: contextFromProviderInit({ providerName }),
            nextState: "ERROR",
            error: convertError({ error }),
          });
          onStateChange({
            context: contextFromProvider({ providerName: displayName() }),
            nextState: "ERROR",
          });
        }),
        (error) => Promise.reject(error)
      )
    )();

const makeListLives =
  ({
    getSpecs,
    getTargetGroupTypes,
    getClient,
    getLives,
    getResourcesByType,
    providerName,
  }) =>
  ({
    onStateChange = identity,
    options = {},
    title = TitleListing,
    readWrite = false,
  } = {}) =>
    pipe(
      getSpecs,
      switchCase(
        () => readWrite,
        filterReadWriteClient({
          options,
          targetTypes: getTargetGroupTypes(),
        }),
        filterReadClient({
          options,
          targetTypes: getTargetGroupTypes(),
        })
      ),
      map((spec) => ({
        meta: pipe(spec, pick(["type", "group", "groupType", "providerName"])),
        key: `${spec.providerName}::${spec.groupType}`,
        dependsOn: pipe(
          spec,
          get("dependsOnList", []),
          map(prepend(`${spec.providerName}::`))
        ),
        executor: ({ results }) =>
          pipe(
            all({
              client: () => getClient(spec),
              request: () => ({
                lives: getLives(),
                deep: true,
                options,
                resources: getResourcesByType(spec),
              }),
            }),
            ({ client, request }) => client.getLives(request),
            //TODO add client.toString()
            ({ error, resources }) => ({
              ...pipe(error, when(identity, objOf("error"))),
              resources,
              groupType: spec.groupType,
              providerName: spec.providerName,
            }),
            tap((resourcesPerType) => {
              assert(resourcesPerType);
              //getLives().addResources(resourcesPerType);
            })
          )(),
      })),
      Lister({
        poolSize: 10,
        onStateChange: ({ key, meta, result, error, ...other }) => {
          assert(key);
          assert(meta.type);
          assert(meta.groupType);
          assert(meta.providerName);

          onStateChange({
            context: contextFromClient({
              spec: meta,
              title,
            }),
            error,
            ...other,
          });
        },
      }),
      tap((result) => {
        assert(result);
      }),
      assign({
        results: pipe(
          get("results"),
          filterOut(and(not(get("error")), pipe(get("resources"), isEmpty))),
          callProp("sort", (a, b) => a.groupType.localeCompare(b.groupType)),
          map(
            when(
              get("resources"),
              assign({
                resources: pipe(
                  get("resources"),
                  callProp("sort", (a, b) => a.name.localeCompare(b.name))
                ),
              })
            )
          )
        ),
      }),
      assign({ providerName: () => providerName })
    )();

const makeResourcesList =
  ({ getSpecs, providerName }) =>
  () =>
    pipe(
      tap(() => {
        logger.debug(`resourcesList`);
      }),
      getSpecs,
      all({
        resourcesCount: size,
        servicesCount: pipe(groupBy("group"), values, size),
        content: pipe(
          groupBy("group"),
          map.entries(([key, values]) => [
            key,
            pipe(
              () => values,
              map((spec) => `[${spec.type}](${docPrefix(spec)})`),
              switchCase(
                () => isEmpty(key),
                pipe(map(prepend("* ")), callProp("join", "\n")),
                pipe(callProp("join", ", "), prepend(`* ${key}: \n`))
              )
            )(),
          ]),
          values,
          callProp("join", "\n")
        ),
      }),
      ({ resourcesCount, servicesCount, content }) => `---
id: ResourcesList
title: Resources List
---
List of ${resourcesCount} resources in ${servicesCount} services for provider ${providerName}:\n
${content}`
    )();

const buildProviderBase = ({
  toString,
  directory,
  getProviderConfig,
  getContext,
  setLives,
  getLives,
  getResourcesTree,
  providerName,
  displayName,
  dependencies,
  toType,
  servicesList,
  resourcesList,
  listLives,
  listTargets,
  listConfig,
  targetResourcesAdd,
  getClient,
  getResource,
  getResourcesByType,
  getTargetResources,
  getClients,
  hooks: { register, runOnDeployed, runOnDestroyed },
  plans,
  spinners,
  info,
  init,
  unInit,
  startBase,
  getSpecs,
  generateCode,
  getListHof,
}) => ({
  toString,
  directory,
  get config() {
    return getProviderConfig();
  },
  getConfig: getProviderConfig,
  getContext,
  setLives,
  get lives() {
    return getLives();
  },
  resources: getResourcesTree,
  name: providerName,
  displayName,
  dependencies,
  type: toType,
  servicesList,
  resourcesList,
  listLives,
  listTargets,
  listConfig,
  targetResourcesAdd,
  getClient,
  getResource,
  getResourcesByType,
  getTargetResources,
  getClients,
  register,
  runOnDeployed,
  runOnDestroyed,
  ...plans,
  ...spinners,
  info: pipe(
    () => ({
      provider: toString(),
      stage: getProviderConfig().stage,
      ...info(),
    }),
    tap((info) => {
      logger.debug(`info  ${tos(info)}`);
    })
  ),
  init,
  unInit,
  start: startBase,
  getSpecs,
  generateCode,
  getListHof,
});

const finalizeProvider = (ctx) =>
  pipe(
    tap(() => {
      // The closures above hold provider: populate it before building resource makers.
      // Object.assign would freeze the config and lives getters to their first value.
      Object.defineProperties(
        ctx.provider,
        Object.getOwnPropertyDescriptors(buildProviderBase(ctx))
      );
    }),
    () => ({}),
    defaultsDeep(
      createResourceMakers({
        provider: ctx.provider,
        specs: ctx.getSpecs(),
        prefix: "make",
        filterResource: not(get("listOnly")),
        programOptions: ctx.getProgramOptions(),
      })
    ),
    defaultsDeep(
      createResourceMakers({
        provider: ctx.provider,
        specs: ctx.getSpecs(),
        prefix: "use",
        programOptions: ctx.getProgramOptions(),
      })
    ),
    defaultsDeep(
      createResourceMakers({
        provider: ctx.provider,
        specs: ctx.getSpecs(),
        prefix: "useDefault",
        programOptions: ctx.getProgramOptions(),
      })
    ),
    // The closures above hold provider: complete that same object.
    // enhanced only has functions: Object.assign would freeze a getter to its first value.
    // eslint-disable-next-line riocuru/no-object-assign-mutation
    (enhanced) => Object.assign(ctx.provider, enhanced)
  )();

const CoreProvider = ({
  name: providerName,
  displayName = () => providerName,
  directory = "",
  dependencies = {},
  type,
  programOptions = {},
  fnSpecs,
  makeConfig,
  info = () => ({}),
  init = noop,
  unInit = noop,
  start = noop,
  generateCode = noop,
  getListHof = getListHofDefault,
  filterClient = () => true,
  createResources,
  mapGloblalNameToResource = new Map(),
}) =>
  pipe(
    tap(() => {
      assert(makeConfig);
    }),
    all({
      providerName,
      displayName: () => displayName,
      directory,
      dependencies,
      type,
      programOptions,
      fnSpecs: () => fnSpecs,
      makeConfig: () => makeConfig,
      info: () => info,
      init: () => init,
      unInit: () => unInit,
      start: () => start,
      generateCode: () => generateCode,
      getListHof: () => getListHof,
      filterClient: () => filterClient,
      createResources: () => createResources,
      mapGloblalNameToResource,
      // The provider's mutable state: its context and its lives.
      state: { context: {}, lives: undefined },
      provider: {},
      getResource: pipe(
        () => ({ mapGloblalNameToResource }),
        createGetResource
      ),
    }),
    (ctx) => ({ ...ctx, ...createRegistry(ctx) }),
    assign({
      getContext:
        ({ state }) =>
        () =>
          state.context,
      setLives:
        ({ state }) =>
        (livesToSet) => {
          state.lives = livesToSet;
        },
      getProgramOptions: makeGetProgramOptions,
      getProviderConfig: makeGetProviderConfig,
      toType:
        ({ type, providerName }) =>
        () =>
          type ?? providerName,
    }),
    assign({
      getLives: makeGetLives,
      getSpecs: makeGetSpecs,
      hooks: createHooks,
      toString:
        ({ providerName, toType }) =>
        () => ({ name: providerName, type: toType() }),
    }),
    assign({
      spinners: pipe(
        ({ hooks: { getHooks }, ...ctx }) => ({ ...ctx, getHooks }),
        createSpinners
      ),
      createClientFromSpec: makeCreateClientFromSpec,
      validate: makeValidate,
      servicesList:
        ({ getSpecs }) =>
        ({}) =>
          pipe(getSpecs, pluck("group"), uniq, callProp("join", EOL))(),
      resourcesList: makeResourcesList,
    }),
    assign({
      getClients: makeGetClients,
      getClient: makeGetClient,
      listTargets: makeListTargets,
      listConfig: makeListConfig,
    }),
    assign({
      targetResourcesBuildMap: makeTargetResourcesBuildMap,
      listLives: makeListLives,
      plans: createPlans,
    }),
    assign({ startBase: makeStartBase }),
    finalizeProvider
  )();

export default CoreProvider;

export { buildProviderConfig };
