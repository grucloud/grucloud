import assert from "assert";
import {
  all,
  assign,
  callProp,
  sort,
  defaultsDeep,
  eq,
  evolve,
  filter,
  filterOut,
  find,
  flatMap,
  forEach,
  get,
  identity,
  includes,
  isEmpty,
  isFunction,
  isIn,
  map,
  noop,
  objOf,
  or,
  pick,
  pipe,
  pluck,
  size,
  some,
  switchCase,
  tap,
  tryCatch,
  unless,
  values,
  when,
  reject,
} from "riocuru";
import { Lister } from "./Lister.js";
import createLogger from "./logger.js";
import { tos } from "./tos.js";
import { Planner, mapToGraph } from "./Planner.js";
import { convertError, TitleDeploying } from "./Common.js";
import { buildGraphLive } from "./GraphLive.js";
import { buildGraphTarget } from "./GraphTarget.js";
import { buildGraphTree } from "./GraphTree.js";
import { decorateLive } from "./Client.js";
import {
  nextStateOnError,
  contextFromProvider,
  contextFromPlanner,
  contextFromResource,
  createGetResource,
  contextFromHookGlobal,
  contextFromHookGlobalInit,
  contextFromHookGlobalAction,
  addErrorToResults,
  assignErrorToObject,
} from "./ProviderCommon.js";
import * as GraphCommon from "./GraphCommon.js";
import { createLives } from "./Lives.js";
import { toCosts } from "./cost.js";
const logger = createLogger({ prefix: "ProviderGru" });

const dependenciesTodependsOn = ({ dependencies, stacks }) =>
  pipe(
    tap(() => {
      assert(Array.isArray(stacks));
    }),
    () => dependencies,
    values,
    pluck("name"),
    filter((name) => pipe(() => stacks, find(eq(get("provider.name"), name)))())
  )();

const runnerParams = ({ provider, isProviderUp, stacks }) => ({
  key: provider.name,
  meta: { providerName: provider.name, provider },
  dependsOn: dependenciesTodependsOn({
    dependencies: provider.dependencies,
    stacks,
  }),
  isUp: isProviderUp,
});

const buildDependsOnReverse = (stacks) =>
  pipe(
    () => stacks,
    map(
      pipe(get("provider"), ({ name, dependencies }) => ({
        name,
        dependsOn: dependenciesTodependsOn({ dependencies, stacks }),
      }))
    ),
    (specDependsOn) =>
      pipe(
        () => specDependsOn,
        map(({ name }) => ({
          name,
          dependsOn: pipe(
            () => specDependsOn,
            filter(pipe(get("dependsOn"), includes(name))),
            pluck("name")
          )(),
        }))
      )()
  )();

const getProviderConfig = pipe(
  get("provider.config"),
  tap((config) => {
    assert(config);
  })
);

const listLives = ({
  onStateChange,
  onProviderEnd = noop,
  options,
  readWrite,
}) =>
  pipe(
    tap((providers) => {
      //logger.info(`listLives ${JSON.stringify({ options, readWrite })}`);
      assert(onStateChange);
      assert(providers);
    }),
    map((provider) =>
      pipe(
        tap(() => {
          assert(provider);
        }),
        () => ({ onStateChange, options, readWrite }),
        provider.listLives,
        tap(
          pipe(
            assign({ onStateChange: () => onStateChange }),
            provider.spinnersStopListLives
          )
        ),
        tap(pipe(assign({ provider }), onProviderEnd))
      )()
    ),
    addErrorToResults
  );

const startHookGlobalSpinners = ({ hookType, onStateChange, hookInstance }) =>
  pipe(
    () => {
      //logger.debug(`startHookGlobalSpinners: ${hookType}`);
      assert(hookType);
      assert(onStateChange);
      assert(hookInstance[hookType]);
    },
    all({
      context: pipe(() => ({ hookType }), contextFromHookGlobalInit),
      nextState: "WAITING",
      indent: 2,
    }),
    onStateChange,
    () => hookInstance,
    get(hookType),
    get("actions"),
    forEach((action) =>
      onStateChange({
        context: contextFromHookGlobalAction({
          hookType,
          name: action.name,
        }),
        nextState: "WAITING",
        indent: 4,
      })
    )
  )();

const runGlobalActions = ({
  actions,
  hookType,
  onStateChange,
  actionPayload,
}) =>
  pipe(
    tap(() => {
      logger.debug(`runGlobalActions: ${hookType}, #action ${size(actions)}`);
      //assert(Array.isArray(actions), "actions is not an array");
      assert(hookType);
      assert(onStateChange);
    }),
    () => actions,
    map((action) =>
      pipe(
        tap(() => {
          assert(action);
          assert(isFunction(action.command), `command is not a function`);
          assert(action.name, "action is missing the name properties");
          logger.debug(`action name: ${action.name}`);
        }),
        tap(
          pipe(
            all({
              context: pipe(
                () => ({
                  hookType,
                  name: action.name,
                }),
                contextFromHookGlobalAction
              ),
              nextState: "RUNNING",
            }),
            onStateChange
          )
        ),
        tryCatch(
          () => action.command(actionPayload),
          pipe(
            objOf("error"),
            convertError,
            tap((error) => {
              logger.error(
                `runCommandGlobal ${convertError({
                  error,
                  name: action.name,
                })}`
              );
            }),
            (error) => ({ error, action: action.name })
          )
        ),
        tap(
          pipe(
            ({ error } = {}) => ({
              context: contextFromHookGlobalAction({
                hookType,
                name: action.name,
              }),
              nextState: nextStateOnError(error),
              error,
            }),
            onStateChange
          )
        )
      )()
    ),
    all({ error: some(get("error")), results: identity }),
    tap((result) => {
      assert(result);
    })
  )();

const runHookInstance = ({ hookType, onStateChange, hookInstance }) =>
  pipe(
    tap(() => {
      assert(hookInstance);
      assert(hookInstance[hookType]);
    }),
    tap(
      pipe(
        () => ({
          hookType,
          onStateChange,
          hookInstance,
        }),
        startHookGlobalSpinners
      )
    ),
    tap(
      pipe(
        all({
          context: pipe(() => ({ hookType }), contextFromHookGlobalInit),
          nextState: "RUNNING",
        }),
        onStateChange
      )
    ),
    tryCatch(
      pipe(
        () => hookInstance,
        get(hookType),
        callProp("init"),
        tap((actionPayload) => {
          logger.debug(`init result: ${actionPayload}`);
        }),
        tap(
          pipe(
            all({
              context: pipe(() => ({ hookType }), contextFromHookGlobalInit),
              nextState: "DONE",
            }),
            onStateChange
          )
        ),
        (actionPayload) => ({ kind: "#hookActions", actionPayload }),
        assign({
          results: pipe(
            ({ actionPayload }) => ({
              onStateChange,
              actions: hookInstance[hookType].actions,
              hookType,
              actionPayload,
            }),
            runGlobalActions
          ),
        }),
        assignErrorToObject
      ),
      pipe(
        objOf("error"),
        convertError,
        tap((error) => {
          logger.error(`runHookInstance ${hookType}, ${tos(error)}`);
        }),
        tap(
          pipe(
            (error) => ({
              context: contextFromHookGlobalInit({ hookType }),
              nextState: "ERROR",
              error,
            }),
            onStateChange
          )
        ),
        (error) => ({ error, hookType })
      )
    ),
    tap((result) => {
      assert(result);
    })
  )();

const makeGetProviders = ({ stacks }) =>
  pipe(
    tap(() => {
      assert(stacks);
    }),
    () => stacks,
    pluck("provider")
  );

const makeGetSpecs =
  ({ getProviders }) =>
  () =>
    pipe(getProviders, flatMap(callProp("getSpecs")))();

const makeGetStack =
  ({ stacks }) =>
  ({ providerName }) =>
    pipe(
      () => stacks,
      find(eq(get("provider.name"), providerName)),
      tap.if(isEmpty, () => {
        assert(`no provider with name: '${providerName}'`);
      })
    )();

const makeGetProvider =
  ({ getProviders }) =>
  ({ providerName }) =>
    pipe(
      tap(() => {
        assert(providerName);
      }),
      getProviders,
      find(eq(get("name"), providerName)),
      tap.if(isEmpty, () => {
        assert(`no provider with name: '${providerName}'`);
      })
    )();

const makeOnStateChangeResource =
  ({ getProvider }) =>
  ({ operation, onStateChange }) =>
  ({ resource, error, ...other }) =>
    pipe(
      tap((params) => {
        assert(resource, "no resource");
        assert(resource.type, "no resource.type");
      }),
      () => ({
        context: contextFromResource({ operation, resource }),
        error,
        ...other,
      }),
      onStateChange,
      tap.if(
        () => error,
        pipe(
          all({
            context: pipe(
              () => ({
                providerName: resource.providerName,
                title: TitleDeploying,
              }),
              contextFromPlanner
            ),
            nextState: pipe(() => true, nextStateOnError),
          }),
          onStateChange,
          all({
            context: pipe(
              all({
                providerName: () => getProvider(resource).displayName(),
              }),
              contextFromProvider
            ),
            nextState: pipe(() => true, nextStateOnError),
          }),
          onStateChange
        )
      )
    )();

const makePlannerExecutor =
  ({ getResource, lives, mapGloblalNameToResource, programOptions }) =>
  ({ item: { resource, live, action, diff } }) =>
    pipe(
      tap(() => {
        assert(resource);
        assert(resource.type);
        assert(resource.name);
        // logger.debug(
        //   `plannerExecutor: executor ${resource.uri}, action: ${action}`
        // );
      }),
      () => ({}),
      assign({ engine: () => getResource(resource) }),
      tap(({ engine }) => {
        assert(engine, `Cannot find resource ${tos(resource)}`);
      }),
      assign({
        resolvedDependencies: ({ engine }) =>
          engine.resolveDependencies({
            dependenciesMustBeUp: true,
          }),
      }),
      assign({
        input: ({ engine, resolvedDependencies }) =>
          engine.resolveConfig({
            live,
            resolvedDependencies,
            deep: true,
          }),
      }),
      assign({
        output: switchCase(
          eq(() => action, "UPDATE"),
          ({ engine, input, resolvedDependencies }) =>
            engine.update({
              payload: input,
              live,
              diff: engine.spec.compare({
                ...engine.spec,
                live,
                lives,
                target: input,
                config: getProviderConfig(engine),
                targetResources: [...mapGloblalNameToResource.values()],
                programOptions,
              }),
              resolvedDependencies,
              lives,
            }),
          eq(() => action, "CREATE"),
          ({ engine, input, resolvedDependencies }) =>
            pipe(
              () => ({ payload: input, resolvedDependencies, lives }),
              engine.create,
              tap((live) => {
                assert(live);
              }),
              decorateLive({
                client: engine.getClient(),
                lives,
                config: getProviderConfig(engine),
              }),
              tap(
                pipe(
                  all({
                    resource: identity,
                    groupType: engine.spec.groupType,
                  }),
                  lives.addResource
                )
              )
            )(),
          eq(() => action, "WAIT_CREATION"),
          ({ engine, input, resolvedDependencies }) =>
            pipe(() => ({ lives }), engine.waitForResourceUp)(),
          () => {
            assert(false, `action '${action}' is not handled`);
          }
        ),
      }),
      pick(["input", "output"])
    )();

const makeUpsertResources =
  ({
    getSpecs,
    mapGloblalNameToResource,
    plannerExecutor,
    onStateChangeResource,
  }) =>
  ({ onStateChange, title }) =>
  (plans) =>
    pipe(
      tap((params) => {
        assert(onStateChange);
        assert(title);
        assert(Array.isArray(plans));
        assert(plans);
      }),
      () => plans,
      switchCase(
        isEmpty,
        pipe(() => ({ error: false, plans })),
        pipe(
          all({
            plans,
            dependsOnType: () => getSpecs(),
            dependsOnInstance: () => mapToGraph(mapGloblalNameToResource),
            executor: () => plannerExecutor,
            onStateChange: pipe(
              () => ({
                operation: TitleDeploying,
                onStateChange,
              }),
              onStateChangeResource
            ),
          }),
          Planner,
          callProp("run")
        )
      )
    )();

const makeOnStateChangeDefault =
  ({ getProvider }) =>
  ({ onStateChange }) =>
    when(
      pipe(get("nextState"), isIn(["DONE", "ERROR"])),
      pipe(
        all({
          provider: pipe(all({ providerName: get("key") }), getProvider),
          stopError: ({ result, error }) => result?.error ?? error,
        }),
        ({ provider, stopError }) =>
          provider.spinnersStopProvider({ onStateChange, error: stopError })
      )
    );

const makePlanQuery =
  ({ stacks, getProvider }) =>
  ({ onStateChange = identity, providers } = {}) =>
    pipe(
      tap(() => {
        //logger.info(`planQuery`);
        assert(Array.isArray(providers));
      }),
      () => providers,
      listLives({ onStateChange }),
      switchCase(get("error"), objOf("lives"), (livesData) =>
        pipe(
          () => stacks,
          map(({ provider, isProviderUp }) => ({
            ...runnerParams({ provider, isProviderUp, stacks }),
            executor: ({ results }) =>
              pipe(
                tap(() => {
                  assert(results);
                }),
                () => ({ livesData, onStateChange }),
                provider.planQuery
              )(),
          })),
          Lister({
            onStateChange: when(
              pipe(get("nextState"), isIn(["DONE", "ERROR"])),
              pipe(all({ providerName: get("key") }), getProvider, noop)
            ),
          }),
          evolve({
            results: sort((a, b) =>
              a.providerName.localeCompare(b.providerName)
            ),
          }),
          all({
            lives: livesData,
            resultQuery: identity,
          }),
          assignErrorToObject
        )()
      )
    );

const makePlanApply =
  ({ getProvider, upsertResources, getSpecs }) =>
  ({ plan, onStateChange }) =>
    pipe(
      tap(() => {
        //logger.info(`planApply`);
        assert(Array.isArray(plan.results));
      }),
      () => plan,
      get("results"),
      filterOut(get("error")),
      all({
        plans: identity,
        start: map(
          tryCatch(
            ({ providerName }) =>
              pipe(
                () => ({ providerName }),
                getProvider,
                callProp("start", { onStateChange })
              )(),
            (error, { providerName }) =>
              pipe(
                tap(() => {
                  logger.error(
                    `planApply start error ${tos(convertError({ error }))}`
                  );
                }),
                all({
                  error: pipe(() => ({ error, name: "Apply" }), convertError),
                  providerName,
                })
              )()
          )
        ),
      }),
      assign({
        resultCreate: pipe(
          get("plans"),
          flatMap(get("resultCreate")),
          upsertResources({
            onStateChange,
            title: TitleDeploying,
          })
        ),
      }),
      assign({
        resultHooks: pipe(
          get("plans"),
          map(
            tryCatch(
              pipe(
                pick(["providerName"]),
                getProvider,
                callProp("runOnDeployed", { onStateChange })
              ),
              (error, { providerName }) =>
                pipe(
                  tap(() => {
                    logger.error(
                      `planApply hooks error ${tos(convertError({ error }))}`
                    );
                  }),
                  all({
                    error: pipe(() => ({ error, name: "Apply" }), convertError),
                    providerName,
                  })
                )()
            )
          ),
          addErrorToResults
        ),
      }),
      assign({
        resultOnDeploy: ({ resultCreate }) =>
          pipe(
            tap((params) => {
              assert(resultCreate);
            }),
            getSpecs,
            filter(get("onDeployed")),
            map(
              tryCatch(
                ({ providerName, onDeployed }) =>
                  pipe(
                    () => ({ providerName }),
                    getProvider,
                    (provider) => ({
                      resultCreate,
                      lives: provider.lives,
                      config: provider.getConfig(),
                    }),
                    onDeployed
                  )(),
                pipe(
                  tap((error) => {
                    logger.error(
                      `planApply onDeployed error ${tos(
                        convertError({ error })
                      )}`
                    );
                  }),
                  (error) => ({
                    error: convertError({ error, name: "Apply" }),
                  })
                )
              )
            ),
            addErrorToResults
          )(),
      }),
      tap(
        pipe(
          get("plans"),
          map(({ providerName }) =>
            pipe(
              all({
                context: pipe(
                  () => ({
                    providerName,
                    title: TitleDeploying,
                  }),
                  contextFromPlanner
                ),
                nextState: "DONE",
              }),
              onStateChange,
              all({
                context: pipe(
                  all({
                    providerName: () =>
                      getProvider({ providerName }).displayName(),
                  }),
                  contextFromProvider
                ),
                nextState: "DONE",
              }),
              onStateChange
            )()
          )
        )
      ),
      assignErrorToObject
    )();

// The cost of all the resources of the infrastructure code, deployed or not
const providerCosts = pipe(
  all({
    providerName: get("name"),
    resources: pipe(
      callProp("getTargetResources"),
      filterOut(or(get("readOnly"), get("isDefault"))),
      map(
        all({
          resource: callProp("toJSON"),
          cost: callProp("getCost"),
        })
      )
    ),
  }),
  assign({
    total: pipe(get("resources"), toCosts, get("total")),
    minimum: pipe(get("resources"), toCosts, get("minimum")),
  })
);

const makeStartProvider =
  ({ stacks, getProvider }) =>
  ({ onStateChange, offline = false }) =>
    pipe(
      tap(() => {
        //logger.debug(`startProvider`);
        assert(onStateChange);
        assert(stacks);
      }),
      () => stacks,
      map(({ provider, isProviderUp }) => ({
        ...runnerParams({ provider, isProviderUp, stacks }),
        executor: ({ results }) =>
          pipe(
            () => ({ onStateChange, offline }),
            provider.start,
            () => ({
              provider,
              isProviderUp,
            })
          )(),
      })),
      Lister({
        onStateChange: when(
          eq(get("nextState"), "ERROR"),
          pipe(
            all({ providerName: get("key") }),
            getProvider,
            tap((provider) => {
              logger.error(`error startProvider provider ${provider.name}`);
            }),
            callProp("spinnersStopListLives", {
              onStateChange,
              error: true,
            })
          )
        ),
      }),
      get("results"),
      map(pick(["error", "providerName"])),
      addErrorToResults
    )();

const makePlanQueryDestroy =
  ({ startProvider }) =>
  ({ onStateChange, options, providers }) =>
    pipe(
      tap(() => {
        //logger.info(`planQueryDestroy ${JSON.stringify(options)}`);
        assert(onStateChange);
        assert(Array.isArray(providers));
      }),
      () => providers,
      listLives({ onStateChange, options, readWrite: true }),
      (livesData) =>
        pipe(
          tap((params) => {
            assert(livesData);
          }),
          //TODO start twice ?
          () => ({ onStateChange }),
          startProvider,
          () => providers,
          map((provider) =>
            pipe(
              tap((params) => {
                assert(provider);
              }),
              () => ({ onStateChange, options, livesData }),
              provider.planQueryDestroy,
              tap(
                pipe(
                  assign({ onStateChange: () => onStateChange }),
                  provider.spinnersStopProvider
                )
              )
            )()
          ),
          addErrorToResults,
          (resultQueryDestroy) => ({ lives: livesData, resultQueryDestroy }),
          assignErrorToObject
        )()
    );

const makePlanDestroy =
  ({ getStack, stacks, onStateChangeDefault }) =>
  ({ plan, onStateChange = identity, options }) =>
    pipe(
      tap(() => {
        //logger.info(`planDestroy`);
        assert(plan);
      }),
      () => plan.results,
      filterOut(get("error")),
      map(({ providerName, plans }) =>
        pipe(
          () => ({ providerName }),
          getStack,
          ({ provider }) => ({
            key: providerName,
            meta: { providerName },
            dependsOn: pipe(
              () => stacks,
              buildDependsOnReverse,
              find(eq(get("name"), providerName)),
              get("dependsOn")
            )(),
            isUp: () => true,
            executor: ({}) =>
              pipe(
                () => ({ onStateChange }),
                provider.start,
                assign({
                  resultDestroy: pipe(
                    () => ({
                      plans,
                      planAll: plan,
                      onStateChange,
                      options,
                    }),
                    provider.planDestroy
                  ),
                }),
                assign({
                  resultHooks: pipe(
                    () => ({ onStateChange }),
                    provider.runOnDestroyed
                  ),
                }),
                assignErrorToObject,
                tap((params) => {
                  assert(params);
                })
              )(),
          })
        )()
      ),
      Lister({
        onStateChange: onStateChangeDefault({ onStateChange }),
      })
    )();

//TODO do not use lister
const makeRunCommand =
  ({ stacks, getProviders, onStateChangeDefault }) =>
  ({
    onStateChange = identity,
    commandOptions,
    programOptions,
    functionName,
  } = {}) =>
    pipe(
      tap(() => {
        assert(functionName);
        //logger.info(`runCommand ${functionName}`);
      }),
      () => stacks, //TODO provider up
      map(({ provider, isProviderUp }) => ({
        ...runnerParams({ provider, isProviderUp, stacks }),
        executor: ({ results }) =>
          pipe(
            tap(() => {
              assert(
                provider[functionName],
                `${functionName} is not a provider function `
              );
            }),
            () => ({ onStateChange }),
            provider.start,
            //TODO
            () =>
              provider[functionName]({
                onStateChange,
                commandOptions,
                programOptions,
                providers: getProviders(),
              }),
            assign({ providerName: () => provider.name })
          )(),
      })),
      Lister({
        onStateChange: onStateChangeDefault({ onStateChange }),
        name: functionName,
      })
    )();

const makeRunCommandGlobal =
  ({ hookGlobal, stacks }) =>
  ({ hookType, onStateChange }) =>
    pipe(
      tap(() => {
        assert(hookType);
        assert(onStateChange);
        // logger.debug(
        //   `runCommandGlobal ${hookType}, hashookGlobal: ${!!hookGlobal}`
        // );
      }),
      when(
        () => hookGlobal,
        pipe(
          tap(
            pipe(
              all({
                context: pipe(() => ({ hookType }), contextFromHookGlobal),
                nextState: "WAITING",
              }),
              onStateChange
            )
          ),
          tap(
            pipe(
              all({
                context: pipe(() => ({ hookType }), contextFromHookGlobal),
                nextState: "RUNNING",
              }),
              onStateChange
            )
          ),
          tryCatch(
            pipe(
              tap(() => {
                logger.debug(
                  `runCommandGlobal ${hookType}, hashookGlobal: ${!!hookGlobal}`
                );
                assert(isFunction(hookGlobal));
                assert(stacks);
              }),
              () => ({ stacks }),
              hookGlobal,
              unless(
                pipe(get(hookType), isEmpty),
                pipe(
                  (hookInstance) => ({ hookType, onStateChange, hookInstance }),
                  runHookInstance
                )
              )
            ),
            (error) =>
              pipe(
                tap(() => {
                  logger.error(
                    `runCommandGlobal ${hookType}, ${tos(
                      convertError({ error })
                    )}`
                  );
                }),
                tap(
                  pipe(
                    all({
                      context: pipe(
                        () => ({ hookType }),
                        contextFromHookGlobalInit
                      ),
                      nextState: "ERROR",
                      error: pipe(
                        () => ({ error, name: hookType }),
                        convertError
                      ),
                    }),
                    onStateChange
                  )
                ),
                () => ({ error, hookType })
              )()
          ),
          tap((result) => {
            logger.debug(result);
          }),
          tap(
            pipe(
              ({ error }) => ({
                context: contextFromHookGlobal({ hookType }),
                nextState: nextStateOnError(error),
                error,
              }),
              onStateChange
            )
          )
        )
      )
    )();

const makeGenerateCode =
  ({ getProviders }) =>
  ({ commandOptions, programOptions }) =>
    pipe(
      tap(() => {
        logger.info(
          `generateCode ${JSON.stringify({ commandOptions, programOptions })}`
        );
      }),
      getProviders,
      (providers) =>
        pipe(
          providers,
          // Synchronous loop
          map.pool(
            1,
            tryCatch(
              callProp("generateCode", {
                commandOptions,
                programOptions,
                providers,
              }),
              pipe(
                tap((error) => {
                  logger.error("generateCode", error);
                }),
                reject
              )
            )
          )
        )
    )();

const buildProviderGruObject = ({
  startProvider,
  planQuery,
  planApply,
  planQueryDestroy,
  planDestroy,
  getProvider,
  getProviders,
  runCommand,
  runCommandGlobal,
  generateCode,
  getResource,
}) => ({
  startProvider,
  listLives,
  planQuery,
  planApply,
  planQueryDestroy,
  planDestroy,
  getProvider,
  getProviders,
  runCommand,
  runCommandGlobal,
  getCosts: pipe(getProviders, map(providerCosts)),
  buildGraphTarget: ({ options }) =>
    pipe(
      all({
        providers: () => getProviders(),
        options: pipe(
          () => options,
          defaultsDeep(GraphCommon.optionsDefault({ kind: "target" }))
        ),
      }),
      buildGraphTarget
    )(),
  buildGraphLive: ({ lives, options }) =>
    pipe(
      all({
        lives,
        options: pipe(
          () => options,
          defaultsDeep(GraphCommon.optionsDefault({ kind: "live" }))
        ),
      }),
      buildGraphLive
    )(),
  buildGraphTree: ({ options }) =>
    pipe(
      all({
        providers: () => getProviders(),
        options,
      }),
      buildGraphTree
    )(),
  generateCode,
  getResource,
});

export const ProviderGru = ({
  mapGloblalNameToResource = new Map(),
  hookGlobal,
  stacks,
  lives = createLives(),
  programOptions = {},
}) =>
  pipe(
    tap(() => {
      assert(Array.isArray(stacks));
      assert(mapGloblalNameToResource);
      assert(programOptions);
    }),
    tap(
      pipe(
        () => stacks,
        forEach(({ provider, resources, hooks }) =>
          pipe(
            tap(() => {
              assert(provider);
              assert(provider.register);
            }),
            () => ({ resources, hooks }),
            provider.register,
            () => provider.setLives(lives)
          )()
        )
      )
    ),
    all({
      mapGloblalNameToResource,
      hookGlobal: () => hookGlobal,
      stacks,
      lives,
      programOptions,
      getResource: pipe(
        () => ({ mapGloblalNameToResource }),
        createGetResource
      ),
    }),
    assign({
      getProviders: makeGetProviders,
      getStack: makeGetStack,
      plannerExecutor: makePlannerExecutor,
      runCommandGlobal: makeRunCommandGlobal,
    }),
    assign({
      getSpecs: makeGetSpecs,
      getProvider: makeGetProvider,
      generateCode: makeGenerateCode,
    }),
    assign({
      onStateChangeResource: makeOnStateChangeResource,
      onStateChangeDefault: makeOnStateChangeDefault,
      startProvider: makeStartProvider,
    }),
    assign({
      upsertResources: makeUpsertResources,
      planQuery: makePlanQuery,
      planQueryDestroy: makePlanQueryDestroy,
      planDestroy: makePlanDestroy,
      runCommand: makeRunCommand,
    }),
    assign({
      planApply: makePlanApply,
    }),
    buildProviderGruObject
  )();
