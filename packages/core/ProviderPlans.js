import assert from "assert";
import {
  all,
  and,
  assign,
  callProp,
  eq,
  filter,
  filterOut,
  find,
  flatMap,
  flatten,
  get,
  identity,
  isEmpty,
  map,
  noop,
  not,
  or,
  pick,
  pipe,
  some,
  sort,
  switchCase,
  tap,
  tryCatch,
} from "riocuru";
import createLogger from "./logger.js";
import { retryCall } from "./Retry.js";
import { mapPoolSize, TitleQuery, TitleDestroying } from "./Common.js";
import { Planner, mapToGraph } from "./Planner.js";
import { hideSecrets } from "./secrets.js";
import {
  nextStateOnError,
  hasResultError,
  PlanDirection,
  isTypeMatch,
  contextFromProvider,
  contextFromPlanner,
  contextFromResource,
  providerRunning,
} from "./ProviderCommon.js";
const logger = createLogger({ prefix: "ProviderPlans" });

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
                  // live is also what destroys the resource: it keeps its secrets.
                  liveDisplayed: pipe(
                    resource,
                    get("live"),
                    client.spec.displayResource(),
                    hideSecrets(client.spec)
                  ),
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
      sort((a, b) => a.resource.groupType.localeCompare(b.resource.groupType))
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
  ({ providerName, getSpecs, getTargetResources, destroyById }) =>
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
        dependsOnInstance: mapToGraph(getTargetResources()),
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

// The methods of a provider to plan the changes, and to destroy the resources.
export const createPlans = pipe(
  assign({
    planFindDestroy: makePlanFindDestroy,
    planUpsert: makePlanUpsert,
    destroyById: makeDestroyById,
  }),
  assign({
    planQueryDestroy: makePlanQueryDestroy,
    planQuery: makePlanQuery,
    planDestroy: makePlanDestroy,
  }),
  pick(["planFindDestroy", "planQueryDestroy", "planQuery", "planDestroy"])
);
