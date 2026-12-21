import assert from "assert";
import {
  all,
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
  identity,
  includes,
  isEmpty,
  isFunction,
  map,
  objOf,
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

export const ProviderGru = ({
  mapGloblalNameToResource = new Map(),
  hookGlobal,
  stacks,
  lives = createLives(),
  programOptions = {},
}) => {
  assert(Array.isArray(stacks));
  assert(mapGloblalNameToResource);
  assert(programOptions);
  const getResource = createGetResource({ mapGloblalNameToResource });

  const getProviderConfig = pipe(
    get("provider.config"),
    tap((config) => {
      assert(config);
    })
  );

  const onStateChangeResource =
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
            () => ({
              context: contextFromPlanner({
                providerName: resource.providerName,
                title: TitleDeploying,
              }),
              nextState: nextStateOnError(true),
            }),
            onStateChange,
            () => ({
              context: contextFromProvider({
                providerName: getProvider(resource).displayName(),
              }),
              nextState: nextStateOnError(true),
            }),
            onStateChange
          )
        )
      )();

  const upsertResources =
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
            () => ({
              plans,
              dependsOnType: getSpecs(),
              dependsOnInstance: mapToGraph(mapGloblalNameToResource),
              executor: plannerExecutor,
              onStateChange: onStateChangeResource({
                operation: TitleDeploying,
                onStateChange,
              }),
            }),
            Planner,
            callProp("run")
          )
        )
      )();

  const plannerExecutor = ({ item: { resource, live, action, diff } }) =>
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
              tap((resource) => {
                lives.addResource({
                  groupType: engine.spec.groupType,
                  resource,
                });
              })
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

  const getProviders = pipe(
    tap(() => {
      assert(stacks);
    }),
    () => stacks,
    pluck("provider")
  );

  const getSpecs = pipe(getProviders, flatMap(pipe(callProp("getSpecs"))));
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
  )();

  const onStateChangeDefault =
    ({ onStateChange }) =>
    ({ key, error, result, nextState }) =>
      pipe(
        tap.if(
          pipe(() => ["DONE", "ERROR"], includes(nextState)),
          pipe(
            all({
              provider: pipe(() => ({ providerName: key }), getProvider),
              stopError: () => result?.error ?? error,
            }),
            ({ provider, stopError }) =>
              provider.spinnersStopProvider({ onStateChange, error: stopError })
          )
        )
      )();

  const getStack = ({ providerName }) =>
    pipe(
      () => stacks,
      find(eq(get("provider.name"), providerName)),
      tap.if(isEmpty, () => {
        assert(`no provider with name: '${providerName}'`);
      })
    )();

  const getProvider = ({ providerName }) =>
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

  const listLives = ({
    onStateChange,
    onProviderEnd = () => {},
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
              get("error"),
              (error) => ({ onStateChange, error }),
              provider.spinnersStopListLives
            )
          ),
          tap(({ error }) => {
            onProviderEnd({ provider, error });
          })
        )()
      ),
      addErrorToResults
    );

  const planQuery = ({ onStateChange = identity, providers } = {}) =>
    pipe(
      tap(() => {
        //logger.info(`planQuery`);
        assert(Array.isArray(providers));
      }),
      () => providers,
      listLives({ onStateChange }),
      switchCase(
        get("error"),
        objOf("lives"),
        (livesData) =>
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
              onStateChange: ({ key, result, nextState }) =>
                pipe(
                  tap.if(
                    () => includes(nextState)(["DONE", "ERROR"]),
                    pipe(
                      () => ({ providerName: key }),
                      getProvider,
                      (provider) => {
                        //TODO
                      }
                    )
                  )
                )(),
            }),
            assign({
              results: pipe(
                get("results"),
                callProp("sort", (a, b) =>
                  a.providerName.localeCompare(b.providerName)
                )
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

  const planApply = ({ plan, onStateChange }) =>
    pipe(
      tap(() => {
        //logger.info(`planApply`);
        assert(Array.isArray(plan.results));
      }),
      () => plan,
      get("results"),
      filterOut(get("error")),
      objOf("plans"),
      assign({
        start: pipe(
          get("plans"),
          map(
            tryCatch(
              ({ providerName }) =>
                pipe(
                  () => ({ providerName }),
                  getProvider,
                  callProp("start", { onStateChange })
                )(),
              (error, { providerName }) => {
                logger.error(
                  `planApply start error ${tos(convertError({ error }))}`
                );
                return {
                  error: convertError({ error, name: "Apply" }),
                  providerName,
                };
              }
            )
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
              (error, { providerName }) => {
                logger.error(
                  `planApply hooks error ${tos(convertError({ error }))}`
                );
                return {
                  error: convertError({ error, name: "Apply" }),
                  providerName,
                };
              }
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
                (error) => {
                  logger.error(
                    `planApply onDeployed error ${tos(convertError({ error }))}`
                  );
                  return {
                    error: convertError({ error, name: "Apply" }),
                  };
                }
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
              () => ({
                context: contextFromPlanner({
                  providerName,
                  title: TitleDeploying,
                }),
                nextState: "DONE",
              }),
              onStateChange,
              () => ({
                context: contextFromProvider({
                  providerName: getProvider({ providerName }).displayName(),
                }),
                nextState: "DONE",
              }),
              onStateChange
            )()
          )
        )
      ),
      assignErrorToObject
    )();

  const startProvider = ({ onStateChange, offline = false }) =>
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
        onStateChange: ({ key, result, nextState }) =>
          pipe(
            tap.if(
              //TODO eq ?
              () => includes(nextState)(["ERROR"]),
              pipe(
                pipe(() => ({ providerName: key }), getProvider),
                tap((provider) => {
                  logger.error(`error startProvider provider ${provider.name}`);
                }),
                callProp("spinnersStopListLives", {
                  onStateChange,
                  error: true,
                })
              )
            )
          )(),
      }),
      get("results"),
      map(pick(["error", "providerName"])),
      addErrorToResults
    )();

  const planQueryDestroy = ({ onStateChange, options, providers }) =>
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
              tap(({ error }) => {
                provider.spinnersStopProvider({
                  onStateChange,
                  error,
                });
              })
            )()
          ),
          addErrorToResults,
          (resultQueryDestroy) => ({ lives: livesData, resultQueryDestroy }),
          assignErrorToObject
        )()
    );

  const planDestroy = ({ plan, onStateChange = identity, options }) =>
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
  const runCommand = ({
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

  const startHookGlobalSpinners = ({ hookType, onStateChange, hookInstance }) =>
    pipe(
      () => {
        //logger.debug(`startHookGlobalSpinners: ${hookType}`);
        assert(hookType);
        assert(onStateChange);
        assert(hookInstance[hookType]);
      },
      () => ({
        context: contextFromHookGlobalInit({ hookType }),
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
              () => ({
                context: contextFromHookGlobalAction({
                  hookType,
                  name: action.name,
                }),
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
          () => ({
            context: contextFromHookGlobalInit({ hookType }),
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
              () => ({
                context: contextFromHookGlobalInit({ hookType }),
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

  const runCommandGlobal = ({ hookType, onStateChange }) =>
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
              () => ({
                context: contextFromHookGlobal({ hookType }),
                nextState: "WAITING",
              }),
              onStateChange
            )
          ),
          tap(
            pipe(
              () => ({
                context: contextFromHookGlobal({ hookType }),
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
                    () => ({
                      context: contextFromHookGlobalInit({ hookType }),
                      nextState: "ERROR",
                      error: convertError({ error, name: hookType }),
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

  const generateCode = ({ commandOptions, programOptions }) =>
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
              (error) => {
                logger.error("generateCode", error);
                throw error;
              }
            )
          )
        )
    )();

  return {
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
    buildGraphTarget: ({ options }) =>
      pipe(
        () => ({
          providers: getProviders(),
          options: pipe(
            options,
            defaultsDeep(GraphCommon.optionsDefault({ kind: "target" }))
          ),
        }),
        buildGraphTarget
      )(),
    buildGraphLive: ({ lives, options }) =>
      pipe(
        () => ({
          lives,
          options: pipe(
            options,
            defaultsDeep(GraphCommon.optionsDefault({ kind: "live" }))
          ),
        }),
        buildGraphLive
      )(),
    buildGraphTree: ({ options }) =>
      pipe(
        () => ({
          providers: getProviders(),
          options,
        }),
        buildGraphTree
      )(),
    generateCode,
    getResource,
  };
};
