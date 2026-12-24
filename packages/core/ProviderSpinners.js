import assert from "assert";
import {
  all,
  assign,
  callProp,
  eq,
  filterOut,
  get,
  isEmpty,
  map,
  pick,
  pipe,
  size,
  switchCase,
  tap,
} from "riocuru";
import createLogger from "./logger.js";
import {
  HookType,
  TitleListing,
  TitleDeploying,
  TitleDestroying,
  typeFromResources,
  groupFromResources,
  planToResourcesPerType,
} from "./Common.js";
import {
  nextStateOnError,
  isValidPlan,
  filterReadClient,
  filterReadWriteClient,
  contextFromClient,
  contextFromProvider,
  contextFromProviderInit,
  contextFromResourceType,
  contextFromPlanner,
  contextFromHook,
  contextFromHookAction,
} from "./ProviderCommon.js";
import { buildGroupType } from "./Client.js";
const logger = createLogger({ prefix: "ProviderSpinners" });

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
  ({ getHooks, setHookWaitingState }) =>
  ({ onStateChange, hookType }) =>
    pipe(
      getHooks,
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

// Tells the user interface what a provider is about to do: each spinner waits, then ends.
export const createSpinners = pipe(
  assign({
    setHookWaitingState: makeSetHookWaitingState,
    spinnersStartProvider: makeSpinnersStartProvider,
    spinnersStopProvider: makeSpinnersStopProvider,
    spinnersStartResources: makeSpinnersStartResources,
    spinnersStartClient: makeSpinnersStartClient,
    spinnersStopClient: makeSpinnersStopClient,
  }),
  assign({
    spinnersStartHooks: makeSpinnersStartHooks,
    spinnersStartQuery: makeSpinnersStartQuery,
    spinnersStartListLives: makeSpinnersStartListLives,
    spinnersStopListLives: makeSpinnersStopListLives,
    spinnersStartDestroyQuery: makeSpinnersStartDestroyQuery,
  }),
  assign({
    spinnersStartDeploy: makeSpinnersStartDeploy,
    spinnersStartDestroy: makeSpinnersStartDestroy,
    spinnersStartHook: makeSpinnersStartHook,
  }),
  pick([
    "spinnersStopProvider",
    "spinnersStartHook",
    "spinnersStartQuery",
    "spinnersStartDeploy",
    "spinnersStartListLives",
    "spinnersStopListLives",
    "spinnersStartDestroyQuery",
    "spinnersStartDestroy",
  ])
);
