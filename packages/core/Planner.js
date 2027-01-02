import assert from "assert";
import createLogger from "./logger.js";
import { tos } from "./tos.js";
import {
  all,
  and,
  assign,
  callProp,
  eq,
  filter,
  filterOut,
  find,
  first,
  flatMap,
  forEach,
  get,
  includes,
  isDeepEqual,
  isEmpty,
  isFunction,
  isIn,
  isString,
  map,
  not,
  pick,
  pipe,
  pluck,
  prepend,
  size,
  some,
  switchCase,
  tap,
  tryCatch,
  uniq,
  values,
  when,
  split,
  isNotEmpty,
} from "riocuru";
import { logError, convertError } from "./Common.js";
const logger = createLogger({ prefix: "Planner" });

const STATES = {
  WAITING: "WAITING",
  RUNNING: "RUNNING",
  ERROR: "ERROR",
  DONE: "DONE",
};

export const mapToGraph = (mapResource) =>
  pipe(
    () => [...mapResource.values()],
    map((resource) => ({
      ...resource.toJSON(),
      dependsOn: pipe(
        tap(() => {
          assert(isFunction(resource.dependencies));
        }),
        () => resource.dependencies(),
        values,
        flatMap(
          switchCase(
            isString,
            () => [],
            isEmpty,
            () => [],
            get("name"),
            (resource) => [resource.toJSON()],
            pipe(
              values,
              map(
                pipe(
                  tap((dep) => {
                    assert(dep, `no dependency for ${resource.name}`);
                    assert(dep.toJSON, `dependency has no toJSON function`);
                  }),
                  callProp("toJSON")
                )
              )
            )
          )
        )
      )(),
    }))
  )();

const parseFullType = (fullType) =>
  pipe(
    () => fullType,
    split("::"),
    when(eq(size, 1), (aType) => [undefined, first(aType)])
  )();

const dependsOnTypeForward = (dependsOnType) =>
  pipe(
    () => dependsOnType,
    map((spec) => ({
      group: spec.group,
      type: spec.type,
      providerName: spec.providerName,
      dependsOn: pipe(
        () => spec.dependsOnType,
        map(
          pipe(parseFullType, ([group, type]) => ({
            group,
            type,
            providerName: spec.providerName,
          }))
        )
      )(),
    }))
  )();

const findDependsOnType = ({
  providerName,
  group,
  type,
  plans,
  dependsOnType,
}) =>
  pipe(
    tap(() => {
      assert(providerName);
      assert(type);
      assert(Array.isArray(plans));
      assert(Array.isArray(dependsOnType));
    }),
    () => dependsOnType,
    find(
      and(
        eq(get("providerName"), providerName),
        eq(get("group"), group),
        eq(get("type"), type)
      )
    ),
    tap((x) => {
      assert(x, `${group}::${type}, ${JSON.stringify(dependsOnType)}`);
    }),
    get("dependsOn", []),
    flatMap((dependOn) =>
      pipe(
        () => plans,
        tap((x) => {
          assert(dependOn.providerName);
          assert(dependOn.type);
        }),
        filter(
          pipe(
            get("resource"),
            pick(["providerName", "type", "group"]),
            (resource) => isDeepEqual(resource)(dependOn)
          )
        ),
        pluck("resource"),
        filterOut(get("readOnly"))
      )()
    ),
    tap((dependsOn) => {
      logger.debug(`findDependsOnType ${JSON.stringify({ type, dependsOn })}`);
    })
  )();

const pickResource = pick([
  "uri",
  "name",
  "id",
  "group",
  "type",
  "groupType",
  "providerName",
]);

// The resources to destroy before this one, although they do not depend on it: see destroyAfter in SpecDefault
const findDestroyAfter = ({ plans, specs, groupType, providerName }) =>
  pipe(
    specs,
    find(
      and(
        eq(get("groupType"), groupType),
        eq(get("providerName"), providerName)
      )
    ),
    get("destroyAfter", []),
    (destroyAfter) =>
      pipe(
        plans,
        pluck("resource"),
        filter(
          and(
            eq(get("providerName"), providerName),
            pipe(get("groupType"), isIn(destroyAfter))
          )
        ),
        map(pickResource)
      )
  );

const dependsOnInstanceReverse = ({ plans, specs }) =>
  pipe(
    tap((params) => {
      assert(plans);
      assert(specs);
    }),
    () => plans,
    pluck("resource"),
    map(({ uri, id, groupType, type, group, providerName }) => ({
      uri,
      providerName,
      group,
      type,
      dependsOn: pipe(
        () => plans,
        pluck("resource"),
        filter((resource) =>
          pipe(
            () => resource,
            get("dependencies"),
            filter(({ groupType }) =>
              pipe(
                () => specs,
                find(eq(get("groupType"), resource.groupType)),
                get("dependsOnTypeDestroy"),
                includes(groupType)
              )()
            ),
            flatMap(({ providerName, groupType, ids }) =>
              pipe(() => ids, map(prepend(`${providerName}::${groupType}::`)))()
            ),
            find(eq(`${providerName}::${groupType}::${id}`))
          )()
        ),
        map(pickResource),
        (dependsOn) => [
          ...dependsOn,
          ...findDestroyAfter({ plans, specs, groupType, providerName }),
        ]
      )(),
    }))
  )();

const findDependsOnInstance = ({ uri, plans, dependsOnInstance }) =>
  pipe(
    tap(() => {
      assert(uri);
      assert(Array.isArray(plans));
      assert(dependsOnInstance);
    }),
    () => dependsOnInstance,
    find(eq(get("uri"), uri)),
    get("dependsOn"),
    pluck("uri"),
    flatMap((uri) =>
      pipe(
        () => plans,
        filter(eq(get("resource.uri"), uri)),
        pluck("resource")
      )()
    )
  )();

const DependencyTree = ({ plans, dependsOnType, dependsOnInstance, down }) =>
  pipe(
    tap(() => {
      assert(Array.isArray(plans));
      assert(Array.isArray(dependsOnType));
      assert(Array.isArray(dependsOnInstance));
    }),
    switchCase(
      () => down,
      // DOWN
      pipe(
        () => plans,
        pluck("resource"),
        map(({ name, providerName, type, group, uri }) => ({
          name,
          uri,
          dependsOn: uniq([
            // ...findDependsOnType({
            //   group,
            //   providerName,
            //   type,
            //   plans,
            //   dependsOnType: dependsOnTypeReverse(dependsOnType),
            // }),
            ...findDependsOnInstance({
              uri,
              plans,
              dependsOnInstance: dependsOnInstanceReverse({
                plans,
                specs: dependsOnType,
              }),
            }),
          ]),
        }))
      ),
      // UP
      pipe(
        () => plans,
        pluck("resource"),
        map(({ name, providerName, group, type, uri }) => ({
          name,
          uri,
          dependsOn: uniq([
            ...findDependsOnType({
              providerName,
              group,
              type,
              plans,
              dependsOnType: dependsOnTypeForward(dependsOnType),
            }),
            ...findDependsOnInstance({
              uri,
              plans,
              dependsOnInstance,
            }),
          ]),
        }))
      )
    )
  )();

const itemToKey = pipe(
  tap((item) => {
    assert(item, "item");
    assert(item.resource, "item.resource");
    assert(item.resource.uri, "item.resource.uri");
  }),
  ({ resource: { uri, id } }) => `${uri}::${id}`
);

const findDependsOn = ({ item, dependencyTree }) =>
  pipe(
    () => dependencyTree,
    tap(() => {
      assert(item.resource.uri);
    }),
    find(eq(get("uri"), item.resource.uri)),
    get("dependsOn", [])
  )();

const logOnEndError = (entry) =>
  pipe(
    tap((error) => {
      logger.error(`Planner onEnd  ${tos({ error, entry })}`);
    }),
    tap.if(get("stack"), ({ stack }) => {
      logger.error(`Planner onEnd  ${stack}`);
    }),
    (error) => ({ error, entry })
  );

const makeRunItem =
  ({ executor, onStateChange }) =>
  ({ entry, onEnd }) =>
    pipe(
      tap(() => {
        assert(entry);
        assert(entry.item);
        logger.debug(`runItem begin ${tos(itemToKey(entry.item))}`);
        assert(entry.item, "no entry.item");
      }),
      tryCatch(
        pipe(
          tap(() => {
            assert.equal(
              entry.state,
              STATES.WAITING,
              `runItem already running ${tos(itemToKey(entry.item))}`
            );
            onStateChange({
              resource: entry.item.resource,
              previousState: entry.state,
              nextState: STATES.RUNNING,
            });
            entry.state = STATES.RUNNING;
          }),
          () => ({ item: entry.item }),
          executor,
          tap.if(
            pipe(() => entry, eq(get("item.action"), "CREATE")),
            ({ input, output }) => {
              assert(input, "no input");
              entry.input = input;
              entry.output = output;
            }
          ),
          tap(() => {
            assert(
              pipe(entry, not(eq(get("state"), STATES.ERROR))),
              "entry.state !== STATES.ERROR"
            );
            onStateChange({
              resource: entry.item.resource,
              previousState: entry.state,
              nextState: STATES.DONE,
            });
            entry.state = STATES.DONE;
          })
        ),
        (error) => {
          entry.error = convertError({ error });
          logError({ prefix: "runItem", error });
          onStateChange({
            resource: entry.item.resource,
            previousState: entry.state,
            nextState: STATES.ERROR,
            error: entry.error,
          });
          entry.state = STATES.ERROR;
        }
      ),
      () => entry.item,
      onEnd,
      tap(() => {
        logger.debug(`runItem end ${tos(itemToKey(entry.item))}`);
      })
    )();

const makeOnEnd =
  ({ statusValues, runItem }) =>
  (item) =>
    pipe(
      statusValues,
      tap((values) => {
        logger.debug(`onEnd begin ${tos(itemToKey(item))}`);
      }),
      //Exclude the current resource
      filterOut(eq(get("item.resource.uri"), item.resource.uri)),
      // Find resources that depends on the one that just ended
      filter(pipe(get("dependsOn"), find(eq(get("uri"), item.resource.uri)))),
      //filter(({ dependsOn = [] }) => dependsOn.includes(item.resource.name)),
      tap((resources) => {
        logger.debug(
          `onEnd ${tos(itemToKey(item))}, next #resources ${size(resources)}`
        );
      }),
      map((entry) =>
        pipe(
          entry,
          get("dependsOn"),
          tryCatch(
            pipe(
              filterOut(eq(get("uri"), item.resource.uri)),
              tap((dependsOn) => {
                entry.dependsOn = dependsOn;
              }),
              tap((dependsOn) => {
                logger.debug(
                  `onEnd ${entry.item.resource.name} #dependsOn: ${size(
                    dependsOn
                  )}`
                );
              }),
              switchCase(
                isEmpty,
                tryCatch(
                  pipe(
                    all({
                      entry,
                      onEnd: pipe(() => ({ statusValues, runItem }), makeOnEnd),
                    }),
                    runItem
                  ),
                  logOnEndError(entry)
                ),
                undefined
              )
            ),
            logOnEndError(entry)
          )
        )
      ),
      tap(() => {
        logger.debug(`onEnd end ${tos(itemToKey(item))}`);
      })
    )();

const makeIsDependsOnInPlan = (plans) =>
  pipe(
    get("dependsOn"),
    find((dependOn) =>
      pipe(() => plans, find(eq(get("resource.uri"), dependOn.uri)))()
    )
  );

export const Planner = ({
  plans,
  dependsOnType,
  dependsOnInstance,
  executor,
  down = false,
  onStateChange,
}) =>
  pipe(
    tap(() => {
      assert(Array.isArray(plans));
      assert(Array.isArray(dependsOnType));
      assert(Array.isArray(dependsOnInstance));
      assert(isFunction(executor));
      assert(isFunction(onStateChange));
      logger.info(`Planner #plans: ${size(plans)}`);
      //logger.debug(`Planner #plans: ${plans.length} ${tos({ plans })} `);
    }),
    all({
      dependencyTree: pipe(
        () => ({
          plans,
          dependsOnType,
          dependsOnInstance,
          down,
        }),
        DependencyTree
      ),
      statusMap: () => new Map(),
    }),
    tap(({ statusMap, dependencyTree }) =>
      pipe(
        plans,
        forEach((item) =>
          pipe(
            item,
            itemToKey,
            tap((key) => {
              assert(!statusMap.has(key), `Planner: duplicated key: ${key}`);
              statusMap.set(key, {
                item,
                dependsOn: findDependsOn({ item, dependencyTree }),
                state: STATES.WAITING,
              });
            })
          )
        )
      )
    ),
    assign({
      statusValues:
        ({ statusMap }) =>
        () =>
          [...statusMap.values()],
      runItem: pipe(() => ({ executor, onStateChange }), makeRunItem),
    }),
    assign({
      onEnd: makeOnEnd,
      isDependsOnInPlan: () => makeIsDependsOnInPlan(plans),
    }),
    ({ statusValues, runItem, onEnd, isDependsOnInPlan }) => ({
      run: () =>
        pipe(
          tap(() => {
            logger.debug(`Planner run`);
          }),
          () => plans,
          switchCase(
            isEmpty,
            pipe(
              tap(() => {
                logger.debug(`Planner run: empty plan `);
              }),
              () => ({ error: false, results: [], plans: [] })
            ),
            pipe(
              statusValues,
              tap((x) => {
                logger.debug(`Planner run #resource ${x.length}`);
              }),
              filterOut(isDependsOnInPlan),
              tap((x) => {
                logger.debug(
                  `Planner run: start ${x.length} resource(s) in parallel`
                );
                assert(pipe(x, isNotEmpty), `all resources has dependsOn`);
              }),
              map(
                tryCatch(
                  pipe((entry) => ({ entry, onEnd }), runItem),
                  (error, entry) =>
                    pipe(
                      tap(() => {
                        logger.error(`Planner error ${tos(error)}`);
                      }),
                      () => ({ error, entry })
                    )()
                )
              ),
              all({
                error: pipe(statusValues, some(eq(get("state"), STATES.ERROR))),
                results: statusValues,
                plans,
              })
            )
          )
        )(),
    })
  )();
