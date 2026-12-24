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
  flatten,
  forEach,
  get,
  groupBy,
  identity,
  isEmpty,
  isFunction,
  isString,
  map,
  memoize,
  noop,
  not,
  objOf,
  or,
  pick,
  pipe,
  pluck,
  prepend,
  reduce,
  set,
  size,
  some,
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
import { retryCall } from "./Retry.js";
import {
  mapPoolSize,
  convertError,
  HookType,
  TitleListing,
  TitleQuery,
  TitleDeploying,
  TitleDestroying,
  typeFromResources,
  groupFromResources,
  planToResourcesPerType,
  configProviderDefault,
} from "./Common.js";
import { Lister } from "./Lister.js";
import { Planner, mapToGraph } from "./Planner.js";
import {
  nextStateOnError,
  hasResultError,
  PlanDirection,
  isTypeMatch,
  isValidPlan,
  filterReadClient,
  filterReadWriteClient,
  contextFromClient,
  contextFromProvider,
  contextFromProviderInit,
  contextFromResourceType,
  contextFromPlanner,
  contextFromResource,
  contextFromHook,
  contextFromHookAction,
  providerRunning,
  createGetResource,
} from "./ProviderCommon.js";
import { ResourceMaker } from "./CoreResource.js";
import { createClient, buildGroupType } from "./Client.js";
import { createLives } from "./Lives.js";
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

const filterDestroyResources =
  ({
    client,
    options: {
      all = false,
      name: nameToDelete = "",
      id: idsToDelete = [],
      types = [],
      group = [],
    } = {},
    direction,
  }) =>
  (resource) =>
    pipe(
      tap(() => {
        assert(direction);
      }),
      switchCase(
        // Resource that cannot be deleted
        () => resource.cannotBeDeleted,
        false,
        // Delete all resources
        and(
          () => all,
          () => isEmpty(types)
        ),
        true,
        // ManagedByOther, if types is specified, delete the resource regardless of managedByOther
        and(
          () => isEmpty(types),
          () => resource.managedByOther
        ),
        false,
        // Delete by id
        not(() => isEmpty(idsToDelete)),
        () => idsToDelete.includes(resource.id),
        // Delete by name
        not(() => isEmpty(nameToDelete)),
        eq(() => resource.name, nameToDelete),
        // Not our minion
        and(
          () => isEmpty(types),
          not(() => resource.managedByUs)
        ),
        false,
        // Delete by type
        not(() => isEmpty(types)),
        pipe(
          () => types,
          some((type) =>
            isTypeMatch({
              type,
              typeToMatch: client.spec.type,
              groupTypeToMatch: client.spec.groupType,
            })
          )
        ),
        // PlanDirection
        () => direction == PlanDirection.UP,
        false,
        true
      )
    )();

const onStateChangeResource =
  ({ operation, onStateChange }) =>
  ({ resource, error, ...other }) => {
    // logger.debug(
    //   `onStateChangeResource resource:${tos(resource)}, ${tos(other)}`
    // );

    assert(resource, "no resource");
    assert(resource.type, "no resource.type");

    onStateChange({
      context: contextFromResource({ operation, resource }),
      error,
      ...other,
    });
  };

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

const makeHookAdd =
  ({ hookMap, setHook }) =>
  ({ name, hookInstance }) =>
    pipe(
      tap(() => {
        assert(name);
        assert(hookInstance);
        logger.info(`hookAdd ${name}`);
      }),
      () => hookInstance,
      defaultsDeep({
        name,
        onDeployed: {
          init: noop,
          cleanUp: noop,
          actions: [],
        },
        onDestroyed: {
          init: noop,
          cleanUp: noop,
          actions: [],
        },
      }),
      tap.if(
        () => hookMap.has(name),
        () => {
          logger.info(`hook ${name} already added`);
        }
      ),
      setHook(name)
    )();

const makeGetResourceFromLive =
  ({ mapNameToResource }) =>
  ({ uri }) =>
    pipe(
      tap(() => {
        assert(uri);
      }),
      () => mapNameToResource.get(uri)
    )();

const makeTargetResourcesAdd =
  ({ resourcesSet }) =>
  (resource) =>
    pipe(
      tap(() => {
        resourcesSet.add(resource);
      })
    )();

const makeTargetResourceAddToMap = ({
  state,
  mapNameToResource,
  mapGloblalNameToResource,
  mapTypeToResources,
  getResourcesByType,
  hookAdd,
}) =>
  pipe(
    tap((resource) => {
      assert(resource.name);
      assert(isString(resource.name));
      assert(resource.type);
      assert(resource.spec.groupType);
      assert(resource.spec.providerName);
      logger.debug(`targetResourceAddToMap ${resource.toString()}`);
    }),
    tap.if(
      not(
        and(
          (resource) => mapNameToResource.has(resource.toString()),
          get("spec.listOnly")
        )
      ),
      (resource) =>
        pipe(
          tap(() => {
            state.resourcesObj = pipe(
              state,
              get("resourcesObj"),
              set(
                pipe(
                  () => [resource.group, resource.type, resource.name],
                  filterOut(isEmpty)
                )(),
                () => resource
              )
            );
            mapNameToResource.set(resource.toString(), resource);
            mapGloblalNameToResource.set(
              `${resource.spec.providerName}::${resource.group}::${resource.type}::${resource.name}`,
              resource
            );
          }),
          () => getResourcesByType(resource),
          tap((resourcesByType) => {
            assert(resourcesByType);
            mapTypeToResources.set(resource.groupType, [
              ...pipe(
                resourcesByType,
                filterOut(eq(get("name"), resource.name))
              ),
              resource,
            ]);
          }),
          () => resource,
          get("client"),
          tap.if(get("hook"), (client) =>
            hookAdd({
              name: client.spec.type,
              hookInstance: client.hook({ resource }),
            })
          )
        )()
    )
  );

const makeTargetResourcesBuildMap =
  ({
    getSpecs,
    provider,
    getProgramOptions,
    targetResourcesAdd,
    resourcesSet,
    targetResourceAdd,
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
      //TODO remove below
      () => resourcesSet,
      forEach(tryCatch(targetResourceAdd, () => undefined)),
      () => resourcesSet,
      forEach(targetResourceAdd)
    )();

const makeGetSpecs = ({ getProviderConfig, fnSpecs }) =>
  memoize({ resolver: () => "k" })(
    pipe(
      getProviderConfig,
      fnSpecs,
      map(createSpec({ config: getProviderConfig() }))
    )
  );

const makeGetResourcesByType =
  ({ mapTypeToResources }) =>
  ({ type, group }) =>
    pipe(
      tap(() => {
        assert(type);
        //assert(group);
      }),
      () => mapTypeToResources.get(`${group}::${type}`) ?? []
    )();

const makeCreateClientFromSpec =
  ({
    getTargetResources,
    getResourcesByType,
    getResourceFromLive,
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
      getResourceFromLive,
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

const makeRunScriptCommands =
  ({ providerName }) =>
  ({ onStateChange, hookType, hookName }) =>
    pipe(
      tap((x) => {
        assert(hookType, "hookType");
        assert(hookName, "hookName");
        logger.info(
          `runScriptCommands hookName: ${hookName}, type: ${hookType}`
        );
      }),
      tap(
        pipe(
          all({
            context: pipe(
              () => ({ providerName, hookName, hookType }),
              contextFromHook
            ),
            nextState: "RUNNING",
          }),
          onStateChange
        )
      ),
      tryCatch(
        pipe(
          assign({
            payload: pipe(callProp("init")),
          }),
          ({ actions, payload, cleanUp }) =>
            pipe(
              () => actions,
              map.pool(
                mapPoolSize,
                tryCatch(
                  pipe(
                    tap((action) => {
                      onStateChange({
                        context: contextFromHookAction({
                          providerName,
                          hookType,
                          hookName,
                          name: action.name,
                        }),
                        nextState: "RUNNING",
                      });
                    }),
                    tap((action) => {
                      assert(action.command);
                    }),
                    tap(callProp("command", payload)),
                    tap((action) => {
                      onStateChange({
                        context: contextFromHookAction({
                          providerName,
                          hookType,
                          hookName,
                          name: action.name,
                        }),
                        nextState: "DONE",
                      });
                    })
                  ),
                  (error, action) =>
                    pipe(
                      tap(() => {
                        logger.error(
                          `runScriptCommands ${hookType}, error for ${action.name}`
                        );
                        logger.error(tos(error));
                        pipe(
                          error,
                          tap.if(get("stack"), ({ stack }) => {
                            logger.error(stack);
                          })
                        );
                        onStateChange({
                          context: contextFromHookAction({
                            providerName,
                            hookType,
                            hookName,
                            name: action.name,
                          }),
                          nextState: "ERROR",
                          error: convertError({ error }),
                        });
                      }),
                      () => ({
                        error,
                        action: action.name,
                        hookType,
                        hookName,
                        providerName,
                      })
                    )()
                )
              ),
              tap(() => cleanUp(payload))
            )(),
          tap((xx) => {
            logger.debug(
              `runScriptCommands ${tos({ hookName, hookType })} ${tos(xx)}`
            );
          }),
          all({
            results: identity,
            error: some(get("error")),
          }),
          tap((xx) => {
            logger.debug(
              `runScriptCommands ${tos({ hookName, hookType })} ${tos(xx)}`
            );
          }),
          tap(
            pipe(
              ({ error }) => ({
                context: contextFromHook({ providerName, hookName, hookType }),
                nextState: nextStateOnError(error),
              }),
              onStateChange
            )
          ),
          tap((xx) => {
            logger.info(`runScriptCommands DONE ${tos(xx)}`);
          })
        ),
        (error, script) =>
          pipe(
            tap(() => {
              logger.debug(
                `runScriptCommands error: ${hookName}, type: ${hookType}, script ${tos(
                  script
                )}`
              );
              onStateChange({
                context: contextFromHook({ providerName, hookName, hookType }),
                nextState: "ERROR",
                error: error,
              });
            }),
            () => ({
              results: [{ error, hookType, hookName, providerName, script }],
              error: true,
            })
          )()
      )
    );

const makeRunHook =
  ({ hookMap, runScriptCommands }) =>
  ({ onStateChange, hookType, onHook, skip }) =>
    switchCase(
      not(() => skip),
      pipe(
        () => [...hookMap.values()],
        tap((hooks) => {
          // logger.debug(
          //   `runHook hookType: ${hookType}, #hooks ${hooks.length}`
          // );
          assert(onStateChange);
          assert(hookType);
          assert(onHook);
        }),
        map((hook) =>
          pipe(
            tap(() => {
              assert(hook.name, "name");
              assert(hook[onHook], `hook[onHook]: ${onHook}`);
              logger.debug(`runHook start ${hook.name}`);
            }),
            () => hook[onHook],
            runScriptCommands({
              onStateChange,
              hookType,
              hookName: hook.name,
            }),
            tap((obj) => {
              logger.info(`runHook ${hookType} stop`);
            })
          )()
        ),
        all({ error: some(get("error")), results: identity })
      ),
      undefined
    )();

const makeSetHookWaitingState =
  ({ providerName }) =>
  ({ onStateChange, hookType, hookName }) =>
    pipe(
      tap(({ actions }) => {
        // logger.debug(
        //   `setHookWaitingState ${hookName}::${hookType}, #actions ${actions.length}`
        // );
        assert(hookName, "hookName");
        assert(hookType, "hookType");
      }),
      tap(() => {
        onStateChange({
          context: contextFromHook({ providerName, hookType, hookName }),
          nextState: "WAITING",
          indent: 2,
        });
      }),
      get("actions"),
      map((action) =>
        onStateChange({
          context: contextFromHookAction({
            providerName,
            hookType,
            hookName,
            name: action.name,
          }),
          nextState: "WAITING",
          indent: 4,
        })
      )
    );

const makeSpinnersStartProvider =
  ({ displayName, providerName }) =>
  ({ onStateChange }) =>
    tap(
      pipe(
        all({
          context: pipe(
            all({ providerName: () => displayName() }),
            contextFromProvider
          ),
          nextState: "WAITING",
        }),
        onStateChange,
        all({
          context: pipe(() => ({ providerName }), contextFromProviderInit),
          nextState: "WAITING",
          indent: 2,
        }),
        onStateChange
      )
    );

const makeSpinnersStopProvider =
  ({ displayName }) =>
  ({ onStateChange, error }) =>
    tap(() =>
      onStateChange({
        context: contextFromProvider({ providerName: displayName() }),
        nextState: nextStateOnError(error),
        error,
      })
    )();

const makeSpinnersStartResources =
  ({ providerName }) =>
  ({ onStateChange, title, resourcesPerType }) =>
    tap(
      pipe(
        tap(() => {
          assert(title, "title");
          assert(resourcesPerType, "resourcesPerType");
          assert(
            Array.isArray(resourcesPerType),
            "resourcesPerType must be an array"
          );
          // logger.debug(
          //   `spinnersStartResources ${title}, #resourcesPerType ${size(
          //     resourcesPerType
          //   )}`
          // );
        }),
        all({
          context: pipe(
            () => ({
              providerName,
              title,
              total: resourcesPerType.length,
            }),
            contextFromPlanner
          ),
          nextState: "WAITING",
          indent: 2,
        }),
        onStateChange,
        () =>
          pipe(
            resourcesPerType,
            map((resourcesPerType) =>
              onStateChange({
                context: contextFromResourceType({
                  operation: title,
                  resourcesPerType,
                }),
                nextState: "WAITING",
                indent: 4,
              })
            )
          )
      )
    );

const makeSpinnersStartClient =
  ({ providerName }) =>
  ({ onStateChange, title, specs }) =>
    tap(
      pipe(
        tap(() => {
          assert(title, "title");
          assert(Array.isArray(specs), "specs must be an array");
          //logger.debug(`spinnersStartClient ${title}, #specs ${size(specs)}`);
        }),
        tap(
          pipe(
            all({
              context: pipe(
                all({
                  providerName,
                  title,
                  total: () => size(specs),
                }),
                contextFromPlanner
              ),
              nextState: "WAITING",
              indent: 2,
            }),
            onStateChange
          )
        ),
        () => specs,
        map((spec) =>
          onStateChange({
            context: contextFromClient({ spec, title }),
            nextState: "WAITING",
            indent: 4,
          })
        )
      )
    );

const makeSpinnersStopClient =
  ({ providerName }) =>
  ({ onStateChange, title, error }) =>
    tap(
      pipe(
        tap(() => {
          assert(title, "title");
          //logger.debug(`spinnersStopClient ${title}, error: ${error}`);
        }),
        tap(
          pipe(
            all({
              context: pipe(
                () => ({ providerName, title }),
                contextFromPlanner
              ),
              nextState: () => nextStateOnError(error),
              error,
            }),
            onStateChange
          )
        )
      )
    );

const makeSpinnersStartHooks =
  ({ hookMap, setHookWaitingState }) =>
  ({ onStateChange, hookType }) =>
    pipe(
      () => [...hookMap.values()],
      tap(
        map(({ name, onDeployed, onDestroyed }) =>
          pipe(
            tap(() => {
              logger.debug(`spinnersStart hook`);
            }),
            switchCase(
              eq(() => hookType, HookType.ON_DEPLOYED),
              () => onDeployed,
              eq(() => hookType, HookType.ON_DESTROYED),
              () => onDestroyed,
              pipe(() => `Invalid hook type '${hookType}'`, assert)
            ),
            setHookWaitingState({ onStateChange, hookType, hookName: name })
          )()
        )
      )
    );

const makeSpinnersStartQuery =
  ({
    mapTypeToResources,
    providerName,
    spinnersStartProvider,
    spinnersStartClient,
    getSpecs,
    getTargetGroupTypes,
  }) =>
  ({ onStateChange, options }) =>
    pipe(
      () => [...mapTypeToResources.values()],
      map(filterOut(get("spec.listOnly"))),
      filterOut(isEmpty),
      map(
        all({
          provider: providerName,
          type: typeFromResources,
          group: groupFromResources,
          resources: map(callProp("toJSON")),
        })
      ),
      map(assign({ groupType: buildGroupType })),
      callProp("sort", (a, b) => a.groupType.localeCompare(b.groupType)),
      spinnersStartProvider({ onStateChange }),
      spinnersStartClient({
        onStateChange,
        title: TitleListing,
        specs: pipe(
          getSpecs,
          filterReadClient({
            options,
            targetTypes: getTargetGroupTypes(),
          })
        )(),
      })
    )();

const makeSpinnersStartListLives =
  ({
    spinnersStartProvider,
    spinnersStartClient,
    planQueryDestroy,
    getSpecs,
    getTargetGroupTypes,
  }) =>
  ({ onStateChange, options }) =>
    tap(
      pipe(
        // tap(() => {
        //   logger.debug(`spinnersStartListLives ${options.types}`);
        // }),
        spinnersStartProvider({ onStateChange }),
        spinnersStartClient({
          onStateChange,
          planQueryDestroy,
          title: TitleListing,
          specs: pipe(
            getSpecs,
            filterReadClient({
              options,
              targetTypes: getTargetGroupTypes(),
            })
          )(),
        })
      )
    )();

const makeSpinnersStopListLives =
  ({ spinnersStopClient }) =>
  ({ onStateChange, options, error }) =>
    tap(
      pipe(
        spinnersStopClient({
          onStateChange,
          title: TitleListing,
          error,
        })
        //TODO
        //() => spinnersStopProvider({ onStateChange, error }),
      )
    )();

const makeSpinnersStartDeploy =
  ({
    spinnersStartProvider,
    spinnersStartResources,
    providerName,
    spinnersStartHooks,
  }) =>
  ({ onStateChange, plan }) =>
    tap(
      pipe(
        tap(() => {
          //logger.debug("spinnersStartDeploy");
          assert(plan);
        }),
        spinnersStartProvider({ onStateChange }),
        tap(
          switchCase(
            () => isValidPlan(plan.resultCreate),
            pipe(
              tap(() => {
                assert(Array.isArray(plan.resultCreate));
              }),
              spinnersStartResources({
                onStateChange,
                title: TitleDeploying,
                resourcesPerType: planToResourcesPerType({
                  providerName,
                  plans: plan.resultCreate,
                }),
              })
            ),
            () => {
              logger.debug("no newOrUpdate ");
            }
          )
        ),
        tap(
          switchCase(
            () => isValidPlan(plan.resultDestroy),
            pipe(
              spinnersStartResources({
                onStateChange,
                title: TitleDestroying,
                resourcesPerType: planToResourcesPerType({
                  providerName,
                  plans: plan.resultDestroy,
                }),
              })
            ),
            () => {
              logger.debug("no destroy ");
            }
          )
        ),
        spinnersStartHooks({
          onStateChange,
          hookType: HookType.ON_DEPLOYED,
        })
      )
    )();

const makeSpinnersStartDestroyQuery =
  ({
    spinnersStartProvider,
    spinnersStartClient,
    getSpecs,
    getTargetGroupTypes,
  }) =>
  ({ onStateChange, options }) =>
    pipe(
      spinnersStartProvider({ onStateChange }),
      spinnersStartClient({
        onStateChange,
        title: TitleListing,
        specs: pipe(
          getSpecs,
          filterReadWriteClient({
            options,
            targetTypes: getTargetGroupTypes(),
          })
        )(),
      })
    )();

const makeSpinnersStartDestroy =
  ({
    spinnersStartProvider,
    spinnersStartResources,
    providerName,
    spinnersStartHooks,
  }) =>
  ({ onStateChange, plans }) =>
    pipe(
      tap(() => {
        assert(plans, "plans");
        assert(Array.isArray(plans), "plans !isArray");
        // const resources = pipe([filter(({ error }) => !error), pluck("resource")])(
        //   plans
        // );

        //logger.debug(`spinnersStartDestroy #resources: ${resources.length}`);
      }),
      spinnersStartProvider({ onStateChange }),
      spinnersStartResources({
        onStateChange,
        title: TitleDestroying,
        resourcesPerType: planToResourcesPerType({
          providerName,
          plans,
        }),
      }),
      spinnersStartHooks({
        onStateChange,
        hookType: HookType.ON_DESTROYED,
      })
    )();

const makeSpinnersStartHook =
  ({ spinnersStartProvider, spinnersStartHooks }) =>
  ({ onStateChange, hookType }) =>
    pipe(
      tap(() => {
        //logger.debug(`spinnersStartHook hookType: ${hookType}`);
        assert(hookType);
      }),
      spinnersStartProvider({ onStateChange }),
      spinnersStartHooks({
        onStateChange,
        hookType,
      })
    )();

const makeRegister =
  ({ getProviderConfig, provider, hookAdd }) =>
  ({ resources, hooks = [] }) =>
    pipe(
      () => hooks,
      map((hook) =>
        pipe(
          tap(() => {
            assert(isFunction(hook), "hook must be a function.");
          }),
          all({
            resources,
            config: () => getProviderConfig(),
            provider,
          }),
          hook,
          tap((hookInstance) => {
            assert(
              !isFunction(hookInstance),
              "hook instance must be not a function."
            );
          }),
          (hookInstance) =>
            pipe(
              () => hookInstance,
              get("name", "default"),
              (name) => ({ name, hookInstance }),
              hookAdd
            )()
        )()
      )
    )();

const makeValidate = ({ mapTypeToResources }) =>
  pipe(
    () => [...mapTypeToResources.values()],
    flatten,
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

const makePlanFindDestroy =
  ({ providerName, getClient }) =>
  ({ livesData, options = {}, direction = PlanDirection.DOWN }) =>
    pipe(
      tap(() => {
        // logger.debug(
        //   `planFindDestroy ${JSON.stringify({ options, direction })}`
        // );
        assert(livesData);
      }),
      () => livesData,
      get("results"),
      find(eq(get("providerName"), providerName)),
      get("results"),
      filterOut(get("error")),
      flatMap(({ groupType, resources }) =>
        pipe(
          tap(() => {
            //assert(group); k8s
            assert(groupType);
            assert(
              Array.isArray(resources),
              `no resources for type ${groupType}`
            );
          }),
          () => ({ groupType }),
          getClient,
          (client) =>
            pipe(
              () => resources,
              filter(
                filterDestroyResources({
                  client,
                  options,
                  direction,
                })
              ),
              map(
                pipe((resource) => ({
                  // TODO omit ends up calling isDefault
                  resource,
                  action: "DESTROY",
                  live: client.spec.displayResource()(resource.live),
                  providerName: resource.providerName,
                }))
              )
            )()
        )()
      ),
      filterOut(isEmpty)
    )();

const makePlanQueryDestroy =
  ({ providerName, planFindDestroy }) =>
  ({ livesData, options = {} }) =>
    pipe(
      tap(() => {
        // logger.info(
        //   `planQueryDestroy ${JSON.stringify({ providerName, options })}`
        // );
        assert(livesData);
      }),
      () => ({ providerName }),
      assign({
        //TODO
        plans: pipe(() => ({ livesData, options }), planFindDestroy),
      }),
      assign({ error: some(get("error")) })
    )();

const makePlanUpsert =
  ({ providerName, getTargetResources, getLives }) =>
  ({ onStateChange = noop, lives }) =>
    pipe(
      tap(
        pipe(
          all({
            context: pipe(
              () => ({
                providerName: providerName,
                title: TitleQuery,
              }),
              contextFromPlanner
            ),
            nextState: "RUNNING",
          }),
          onStateChange
        )
      ),
      getTargetResources,
      tap(
        map((resource) =>
          onStateChange({
            context: contextFromResource({
              operation: TitleQuery,
              resource: resource.toJSON(),
            }),
            nextState: "RUNNING",
          })
        )
      ),
      map.pool(
        mapPoolSize,
        tryCatch(
          (resource) =>
            pipe(
              tap(() => {
                onStateChange({
                  context: contextFromResource({
                    operation: TitleQuery,
                    resource: resource.toJSON(),
                  }),
                  nextState: "RUNNING",
                });
              }),
              all({
                resource,
                targetResources: () => getTargetResources(),
                lives: () => getLives(),
              }),
              resource.planUpsert,
              tap((params) => {
                onStateChange({
                  context: contextFromResource({
                    operation: TitleQuery,
                    resource: resource.toJSON(),
                  }),
                  nextState: "DONE",
                });
              })
            )(),
          (error, resource) =>
            pipe(
              tap(() => {
                logger.error(`error query resource ${resource.toString()}`);
                //logger.error(util.inspect(error, { depth: 8 }));
                pipe(
                  error,
                  tap.if(get("stack"), ({ stack }) => {
                    logger.error(stack);
                  })
                );
                onStateChange({
                  context: contextFromResource({
                    operation: TitleQuery,
                    resource: resource.toJSON(),
                  }),
                  nextState: "ERROR",
                  error,
                });
              }),
              () => [{ error, resource: resource.toJSON() }]
            )()
        )
      ),
      filterOut(isEmpty),
      flatten,
      tap(
        pipe(
          (plans) => ({
            context: contextFromPlanner({ providerName, title: TitleQuery }),
            nextState: nextStateOnError(hasResultError(plans)),
          }),
          onStateChange
        )
      ),
      callProp("sort", (a, b) =>
        a.resource.groupType.localeCompare(b.resource.groupType)
      )
    )();

const makePlanQuery =
  ({ providerName, planFindDestroy, planUpsert, displayName }) =>
  ({ livesData, onStateChange = identity, commandOptions = {} } = {}) =>
    pipe(
      {},
      tap(() => {
        // logger.info(`planQuery begins ${providerName}`);
        assert(livesData);
      }),
      providerRunning({ onStateChange, providerName }),
      () => ({ providerName }),
      assign({
        resultDestroy: pipe(
          () => ({
            livesData,
            direction: PlanDirection.UP,
            options: commandOptions,
          }),
          planFindDestroy
        ),
      }),
      assign({
        resultCreate: pipe(
          () => ({
            onStateChange,
          }),
          planUpsert
        ),
      }),
      assign({
        error: or(
          pipe(get("resultCreate"), some(get("error"))),
          pipe(get("resultDestroy"), some(get("error")))
        ),
      }),
      tap(
        pipe(
          ({ error }) => ({
            context: contextFromProvider({ providerName: displayName() }),
            nextState: nextStateOnError(error),
          }),
          onStateChange
        )
      )
    );

const makeDestroyById =
  ({ getClient, getLives, getProviderConfig }) =>
  ({ resource, live }) =>
    pipe(
      tap(() => {
        assert(live);
        assert(resource);
        //logger.debug(`destroyById: ${tos(resource.toString())}`);
      }),
      () => getClient(resource),
      tap((client) => {
        assert(client, `Cannot find endpoint ${resource.toString()}}`);
        assert(client.spec);
      }),
      tap(
        pipe(
          (client) => ({
            name: `destroy ${client.spec.groupType}/${resource.name}`,
            fn: pipe(
              all({
                live,
                id: () =>
                  client.findId({
                    lives: getLives(),
                    config: getProviderConfig(),
                  })(live), // TODO remove id, only use live
                name: resource.name,
                resource,
                lives: () => getLives(),
                config: () => getProviderConfig(),
              }),
              client.destroy
            ),
            isExpectedResult: () => true,
            shouldRetryOnException: client.shouldRetryOnExceptionDelete,
            config: getProviderConfig(),
          }),
          retryCall
        )
      )
    )();

const makePlanDestroy =
  ({ providerName, getSpecs, getMapNameToResource, destroyById }) =>
  ({
    plans,
    planAll,
    onStateChange = identity,
    direction = PlanDirection.DOWN,
  }) =>
    pipe(
      tap(() => {
        assert(Array.isArray(plans), "plans must be an array");
        assert(planAll);
        logger.info(`planDestroy #plans ${plans.length}`);
        //logger.debug(`planDestroy ${tos({ plans, direction })}`);
      }),
      providerRunning({ onStateChange, providerName }),
      tap(
        pipe(
          all({
            context: pipe(
              () => ({
                providerName,
                title: TitleDestroying,
              }),
              contextFromPlanner
            ),
            nextState: "RUNNING",
          }),
          onStateChange
        )
      ),
      () => planAll,
      get("results"),
      flatMap(get("plans")),
      (planDestroyAll) => ({
        plans,
        planDestroyAll,
        dependsOnType: getSpecs(),
        dependsOnInstance: mapToGraph(getMapNameToResource()),
        executor: ({ item }) =>
          pipe(
            () => ({
              resource: item.resource,
              live: item.live,
            }),
            destroyById
          )(),
        down: true,
        onStateChange: onStateChangeResource({
          operation: TitleDestroying,
          onStateChange,
        }),
      }),
      Planner,
      callProp("run"),
      tap(
        pipe(
          ({ error }) => ({
            context: contextFromPlanner({
              providerName,
              title: TitleDestroying,
            }),
            nextState: nextStateOnError(error),
          }),
          onStateChange
        )
      )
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
  state,
  providerName,
  displayName,
  dependencies,
  toType,
  servicesList,
  resourcesList,
  getResourceFromLive,
  spinnersStopProvider,
  spinnersStartHook,
  spinnersStartQuery,
  spinnersStartDeploy,
  spinnersStartListLives,
  spinnersStopListLives,
  spinnersStartDestroyQuery,
  spinnersStartDestroy,
  planQueryDestroy,
  planDestroy,
  planFindDestroy,
  listLives,
  planQuery,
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
  hookAdd,
  info,
  init,
  unInit,
  startBase,
  getSpecs,
  getMapNameToResource,
  generateCode,
  targetResourcesBuildMap,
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
  resources: () => state.resourcesObj,
  name: providerName,
  displayName,
  dependencies,
  type: toType,
  servicesList,
  resourcesList,
  getResourceFromLive,
  spinnersStopProvider,
  spinnersStartHook,
  spinnersStartQuery,
  spinnersStartDeploy,
  spinnersStartListLives,
  spinnersStopListLives,
  spinnersStartDestroyQuery,
  spinnersStartDestroy,
  planQueryDestroy,
  planDestroy,
  planFindDestroy,
  listLives,
  planQuery,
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
  hookAdd,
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
  getMapNameToResource,
  generateCode,
  targetResourcesBuildMap,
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
      // The provider's mutable state: its context, its lives and its target resources.
      state: { context: {}, lives: undefined, resourcesObj: {} },
      hookMap: new Map(),
      mapTypeToResources: new Map(),
      resourcesSet: new Set(),
      mapNameToResource: new Map(),
      provider: {},
      getResource: pipe(
        () => ({ mapGloblalNameToResource }),
        createGetResource
      ),
    }),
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
      setHook:
        ({ hookMap }) =>
        (name) =>
        (newHook) =>
          hookMap.set(name, newHook),
      getMapNameToResource:
        ({ mapNameToResource }) =>
        () =>
          mapNameToResource,
      getResourceFromLive: makeGetResourceFromLive,
      getTargetGroupTypes: ({ mapTypeToResources }) =>
        pipe(() => [...mapTypeToResources.keys()]),
      targetResourcesAdd: makeTargetResourcesAdd,
      getTargetResources:
        ({ mapNameToResource }) =>
        () =>
          [...mapNameToResource.values()],
      getResourcesByType: makeGetResourcesByType,
      toType:
        ({ type, providerName }) =>
        () =>
          type ?? providerName,
    }),
    assign({
      getLives: makeGetLives,
      hookAdd: makeHookAdd,
      getSpecs: makeGetSpecs,
      runScriptCommands: makeRunScriptCommands,
      setHookWaitingState: makeSetHookWaitingState,
      spinnersStartProvider: makeSpinnersStartProvider,
      spinnersStopProvider: makeSpinnersStopProvider,
      spinnersStartResources: makeSpinnersStartResources,
      spinnersStartClient: makeSpinnersStartClient,
      spinnersStopClient: makeSpinnersStopClient,
      toString:
        ({ providerName, toType }) =>
        () => ({ name: providerName, type: toType() }),
    }),
    assign({
      targetResourceAddToMap: makeTargetResourceAddToMap,
      createClientFromSpec: makeCreateClientFromSpec,
      runHook: makeRunHook,
      spinnersStartHooks: makeSpinnersStartHooks,
      spinnersStartQuery: makeSpinnersStartQuery,
      spinnersStopListLives: makeSpinnersStopListLives,
      spinnersStartDestroyQuery: makeSpinnersStartDestroyQuery,
      register: makeRegister,
      validate: makeValidate,
      servicesList:
        ({ getSpecs }) =>
        ({}) =>
          pipe(getSpecs, pluck("group"), uniq, callProp("join", EOL))(),
      resourcesList: makeResourcesList,
    }),
    assign({
      targetResourceAdd:
        ({ targetResourceAddToMap }) =>
        (resource) =>
          pipe(() => targetResourceAddToMap(resource))(),
      getClients: makeGetClients,
      getClient: makeGetClient,
      listTargets: makeListTargets,
      listConfig: makeListConfig,
      runOnDeployed:
        ({ runHook }) =>
        ({ onStateChange, skip }) =>
          runHook({
            onStateChange,
            skip,
            onHook: "onDeployed",
            hookType: HookType.ON_DEPLOYED,
          }),
      runOnDestroyed:
        ({ runHook }) =>
        ({ onStateChange, skip }) =>
          runHook({
            onStateChange,
            skip,
            onHook: "onDestroyed",
            hookType: HookType.ON_DESTROYED,
          }),
      spinnersStartDeploy: makeSpinnersStartDeploy,
      spinnersStartDestroy: makeSpinnersStartDestroy,
      spinnersStartHook: makeSpinnersStartHook,
    }),
    assign({
      targetResourcesBuildMap: makeTargetResourcesBuildMap,
      listLives: makeListLives,
      planFindDestroy: makePlanFindDestroy,
      planUpsert: makePlanUpsert,
      destroyById: makeDestroyById,
    }),
    assign({
      startBase: makeStartBase,
      planQueryDestroy: makePlanQueryDestroy,
      planQuery: makePlanQuery,
      planDestroy: makePlanDestroy,
    }),
    assign({
      spinnersStartListLives: makeSpinnersStartListLives,
    }),
    finalizeProvider
  )();

export default CoreProvider;

export { buildProviderConfig };
