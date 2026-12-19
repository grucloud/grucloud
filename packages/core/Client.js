import assert from "assert";
import {
  and,
  assign,
  callProp,
  defaultsDeep,
  eq,
  every,
  filter,
  filterOut,
  flatMap,
  get,
  includes,
  isIn,
  isEmpty,
  isFunction,
  isObject,
  isString,
  map,
  not,
  or,
  pick,
  pipe,
  some,
  switchCase,
  tap,
  tryCatch,
  uniq,
  unless,
  when,
} from "riocuru";
import memoize from "lodash.memoize";
import createLogger from "./logger.js";
import { tos } from "./tos.js";
const logger = createLogger({ prefix: "Client" });

const showLive =
  ({ options = {} } = {}) =>
  (resource) =>
    pipe(
      tap(() => {
        assert(resource);
      }),
      () => resource,
      and(
        (resource) =>
          pipe(
            () => options.types,
            switchCase(
              not(isEmpty),
              some((type) => pipe(() => resource.groupType, includes(type))()),
              true
            )
          )(),
        pipe(get("groupType"), not(includes(options.typesExclude))),
        switchCase(() => options.defaultExclude, not(get("isDefault")), true),
        not(
          and(
            get("managedByOther"),
            pipe(callProp("usedBy"), every(get("managedByOther")))
          )
        ),
        switchCase(() => options.our, get("managedByUs"), true),
        switchCase(() => options.name, eq(get("name"), options.name), true),
        switchCase(() => options.id, eq(get("id"), options.id), true),
        switchCase(
          and(
            () => options.providerName,
            pipe(() => options.providerNames, not(isEmpty))
          ),
          pipe(get("providerName"), isIn(options.providerNames)),
          true
        ),
        switchCase(
          () => options.canBeDeleted,
          not(get("cannotBeDeleted")),
          true
        )
      )
    )();

const buildGroupType = switchCase(
  get("group"),
  ({ group, type }) => `${group}::${type}`,
  get("type")
);

const defaultMemoizeResolver = () => "k";

const findUsedBy =
  ({ lives, config }) =>
  ({ id, groupType }) =>
    pipe(
      tap(() => {
        assert(lives);
        assert(config);
        assert(id);
        assert(groupType);
      }),
      () => config,
      lives.getByProvider,
      flatMap(get("resources")),
      filter(
        pipe(
          get("dependencies"),
          some(
            and(pipe(get("ids"), includes(id)), eq(get("groupType"), groupType))
          )
        )
      ),
      flatMap((dep) => [dep, ...findUsedBy({ lives, config })(dep)]),
      uniq
    )();

const decorateLive =
  ({ client, options, lives, config }) =>
  (live) =>
    pipe(
      tap((params) => {
        assert(client);
        assert(client.spec);
        assert(lives);
        assert(
          isObject(live),
          `live is not an object, groupType: ${client.spec.groupType},`
        );
        if (isFunction(live)) {
          assert(true);
        }
        assert(config);
      }),
      () => ({
        memoFindName: memoize(
          pipe(
            () => live,
            client.findName({ lives, config }),
            tap((name) => {
              if (!isString(name)) {
                logger.error(
                  `no name in ${tos({ live })}, ${client.spec.groupType}`
                );
                assert(
                  false,
                  `no name in  ${client.spec.groupType} ${tos({ live })}`
                );
              }
            })
          ),
          defaultMemoizeResolver
        ),
        memoFindId: memoize(
          pipe(
            () => live,
            client.findId({ lives, config }),
            tap((id) => {
              if (!isString(id)) {
                assert(
                  isString(id),
                  `no id in live for type ${groupType}: ${JSON.stringify(
                    live,
                    null,
                    4
                  )}`
                );
              }
            })
          ),
          defaultMemoizeResolver
        ),
        memoFindMeta: memoize(
          pipe(() => live, client.findMeta({ lives, config })),
          defaultMemoizeResolver
        ),
        memoIsDefault: memoize(
          pipe(() => live, client.isDefault({ lives, config })),
          defaultMemoizeResolver
        ),
        memoDependencies: memoize(
          pipe(
            () => ({ live, lives, config }),
            client.findDependencies,
            tap((ids) => {
              assert(
                Array.isArray(ids),
                `no ids in findDependencies for ${client.spec.groupType}`
              );
            }),
            filterOut(isEmpty),
            when(
              pipe(() => client.spec.dependencies, not(isEmpty)),
              (deps = []) =>
                pipe(
                  () => client.spec,
                  get("dependencies", {}),
                  tap((dependencies) => {
                    assert(!Array.isArray(dependencies));
                  }),
                  Object.entries,
                  map(
                    ([
                      dependencyKey,
                      { dependencyId, dependencyIds, type, group },
                    ]) =>
                      pipe(
                        tap(() => {
                          assert(dependencyKey);
                          assert(type);
                        }),
                        () => live,
                        switchCase(
                          () => dependencyId,
                          () =>
                            pipe(
                              live,
                              dependencyId({ lives, config }),
                              (id) => [id]
                            ),
                          () => dependencyIds,
                          () => pipe(live, dependencyIds({ lives, config })),
                          undefined
                        ),
                        (ids) => ({ type, group, dependencyKey, ids })
                      )()
                  ),
                  filter(pipe(get("ids"), not(isEmpty))),
                  (additionalDeps) => [...deps, ...additionalDeps]
                )()
            ),
            filter(pipe(get("ids", []), not(isEmpty))),
            map(
              pipe(
                tap(({ type, group, ids }) => {
                  if (!type) {
                    assert(type);
                  }
                }),
                assign({
                  providerName: () => client.spec.providerName,
                  groupType: buildGroupType,
                  ids: pipe(get("ids", []), filterOut(isEmpty), uniq),
                })
              )
            )
          ),
          defaultMemoizeResolver
        ),
      }),
      assign({
        memoUsedBy: ({ memoFindId }) =>
          memoize(
            pipe(
              tap((params) => {
                assert(memoFindId);
              }),
              () => ({ id: memoFindId(), groupType: client.spec.groupType }),
              findUsedBy({ lives, config })
            ),
            defaultMemoizeResolver
          ),
      }),
      ({
        memoFindName,
        memoFindId,
        memoFindMeta,
        memoIsDefault,
        //memoFindNamespace,
        memoDependencies,
        memoUsedBy,
      }) => ({
        groupType: client.spec.groupType,
        group: client.spec.group,
        type: client.spec.type,
        providerName: client.spec.providerName,
        live,
        get name() {
          return memoFindName();
        },
        get id() {
          return memoFindId();
        },
        get meta() {
          return memoFindMeta();
        },
        get isDefault() {
          return memoIsDefault();
        },
        get namespace() {
          return "";
          //TODO
          //return memoFindNamespace();
        },
        displayResource() {
          return client.spec.displayResource({ lives, config })(live);
        },
        hideResource() {
          return client.spec.hideResource({ lives, config })(live);
        },
        get dependencies() {
          return memoDependencies();
        },
        usedBy: memoUsedBy,
      }),
      tap((resource) =>
        Object.defineProperty(resource, "show", {
          enumerable: true,
          get: () => showLive({ lives, options })(resource),
        })
      ),
      tap((resource) =>
        Object.defineProperty(resource, "uri", {
          enumerable: true,
          get: () =>
            client.spec.resourceKey({
              live,
              providerName: client.spec.providerName,
              type: client.spec.type,
              group: client.spec.group,
              name: resource.name,
              meta: resource.meta,
              id: resource.id,
              config,
            }),
        })
      ),
      tap((resource) =>
        Object.defineProperty(resource, "managedByUs", {
          enumerable: true,
          get: pipe(
            () =>
              client.isOurMinion({
                uri: resource.uri,
                resource,
                lives,
                config,
              })(live),
            tap((params) => {
              assert(true);
            })
          ),
        })
      ),
      tap((resource) =>
        Object.defineProperty(resource, "cannotBeDeleted", {
          enumerable: true,
          get: pipe(
            tap((params) => {
              assert(
                isFunction(client.cannotBeDeleted({ resource, lives, config })),
                `no cannotBeDeleted for ${client.spec.groupType}`
              );
            }),
            () => live,
            client.cannotBeDeleted({ resource, lives, config })
          ),
        })
      ),
      tap((resource) =>
        Object.defineProperty(resource, "managedByOther", {
          enumerable: true,
          get: pipe(
            () => live,
            client.managedByOther({ resource, lives, config })
          ),
        })
      ),
      tap((resource) =>
        Object.defineProperty(resource, "displayName", {
          enumerable: true,
          get: () => client.displayName(resource),
        })
      )
    )();

const decorateLives = ({ client, config, options, readOnly, lives }) =>
  pipe(
    tap((params) => {
      assert(client);
      assert(config);
    }),
    get("items", []), // remove
    map(
      unless(
        or(get("error"), get("errors")),
        decorateLive({ client, config, options, readOnly, lives })
      )
    ),
    tap((results) => {
      assert(Array.isArray(results), `no results for ${client.spec.groupType}`);
    })
  );

const createClient = ({
  spec,
  providerName,
  config,
  getResource,
  //Remove getResourcesByType and getListHof
  getResourcesByType,
  getListHof,
  lives,
  getContext,
}) =>
  pipe(
    tap((params) => {
      assert(spec.Client, `missing Client for ${spec.groupType}`);
      assert(lives);
      assert(getContext);
      //TODO
      // assert(provider)
    }),
    () => ({ providerName, spec, config, lives, getContext }),
    spec.Client,
    tap((client) => {
      //assert(getResourcesByType);
      assert(providerName);
      assert(client.spec);
      assert(client.findName);
      //assert(client.getByName);
      assert(client.getList);
    }),
    (client) =>
      pipe(
        () => spec,
        pick(["cannotBeDeleted", "isDefault", "managedByOther"]),
        defaultsDeep(client)
      )(),
    defaultsDeep({
      retryConfigs: { isUp: { retryDelay: 10e3, retryCount: 6 * 25 } },
      displayName: pipe(
        tap((xxx) => {
          assert(true);
        }),
        get("name")
      ),
      displayNameResource: pipe(
        tap((xxx) => {
          assert(true);
        }),
        get("name")
      ),
      findMeta: () => () => undefined,
      findDependencies: () => [],
      findNamespace: () => () => "",
      findNamespaceFromTarget: get("namespace"),
      cannotBeDeleted: () => (live) => false,
      isDefault: () => (live) => false,
      managedByOther: () => (live) => false,
      isOurMinion:
        ({ uri, resource, lives }) =>
        (live) =>
          pipe(() => resource, getResource, Boolean)(),
      configDefault: get("properties"),
      isInstanceUp: not(isEmpty),
      isInstanceError: () => false,
      providerName,
    }),
    assign({
      getList: ({ getList }) => getListHof({ getList, spec }),
      //TODO
      //getList: ({ getList }) => provider.getListHof({ getList, spec }),
      cannotBeDeleted:
        ({ cannotBeDeleted }) =>
        ({ resource, lives }) =>
          cannotBeDeleted({
            lives,
            resources: getResourcesByType(spec),
            resource,
            config,
          }),
    }),
    assign({
      getLives: (client) =>
        pipe(
          tryCatch(
            ({ lives, options }) =>
              pipe(
                () => ({
                  options,
                  lives,
                  config,
                  deep: true,
                  resources: getResourcesByType(client.spec),
                }),
                client.getList,
                decorateLives({
                  client,
                  config,
                  options,
                  lives,
                }),
                tap(
                  pipe(
                    (resources) => ({
                      groupType: client.spec.groupType,
                      resources,
                    }),
                    lives.addResources
                  )
                ),
                (resources) => ({ resources })
              )(),
            pipe(
              tap((error) => {
                logger.error(`list error ${client.spec.groupType}`);
              }),
              pick(["message", "code", "stack", "config", "response"]),
              (error) => ({ error })
            )
          )
        ),
    })
  )();

export { buildGroupType, decorateLive, createClient };
