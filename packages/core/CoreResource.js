import assert from "assert";
import {
  all,
  and,
  append,
  assign,
  callProp,
  eq,
  filter,
  filterOut,
  first,
  flatten,
  forEach,
  get,
  identity,
  isEmpty,
  isFunction,
  isObject,
  isString,
  map,
  memoize,
  mergeWith,
  not,
  objOf,
  or,
  pipe,
  pluck,
  reject,
  size,
  some,
  switchCase,
  tap,
  tryCatch,
  unless,
  values,
  when,
  applyTo,
  join,
  isNotEmpty,
} from "riocuru";
import { generatePassword } from "./utils/generatePassword.js";
import createLogger from "./logger.js";
import { tos } from "./tos.js";
import { retryCall } from "./Retry.js";
import { diffJson } from "@grucloud/diff";
import { convertError } from "./Common.js";
import { hideSecrets } from "./secrets.js";
import { decorateLive } from "./Client.js";
import { deepDefaults } from "./utils/deepDefault.js";
import { multiline } from "./multiline.js";
const logger = createLogger({ prefix: "CoreResources" });

const makeGetId =
  ({ provider }) =>
  ({ group, type, name, path = "id", suffix = "" }) =>
    pipe(
      tap(() => {
        assert(group);
        assert(type);
        assert(name);
        assert(path);
      }),
      () => name,
      provider.lives.getByName({
        group,
        type,
        //TODO
        //providerName: config.providerName,
      }),
      get(
        path,
        `<< ${path} of ${group}::${type}::${name} not available yet >>`
      ),
      append(suffix)
    )();

const makeResourceNameToString =
  ({ provider }) =>
  (resourceName) =>
    switchCase(
      () => isFunction(resourceName),
      pipe(all({ config: () => provider.getConfig() }), resourceName),
      () => resourceName
    )();

const makeDependencyNameToResource =
  ({ spec, provider }) =>
  ({ key: depKey, value, providerName }) =>
    pipe(
      tap(() => {
        assert(depKey);
        assert(value);
      }),
      () => spec.dependencies,
      map.entries(([key, value]) => [
        key,
        when(eq(key, depKey), () => value)(),
      ]),
      filterOut(isEmpty),
      values,
      first,
      switchCase(
        isEmpty,
        () => {
          assert(
            false,
            `Cannot find the dependency ${depKey}, ${value}, groupType: ${spec.groupType} `
          );
        },
        pipe(
          assign({
            name: () => value,
            providerName: switchCase(
              () => providerName,
              () => providerName,
              () => spec.providerName
            ),
          }),
          provider.getResource,
          tap.if(isEmpty, () => {
            logger.info(`no resource`);
            // logger.info(
            //   `no resource for ${uri}, available resources:\n${[
            //     ...mapGloblalNameToResource.keys(),
            //   ].join("\n")} )}`
            // );
          })
        )
      )
    )();

const makeMapDependenciesNameToResource = ({ dependencyNameToResource }) =>
  pipe(
    map.entries(([key, value]) => [
      key,
      pipe(
        () => value,
        switchCase(
          isString,
          pipe(() => ({ key, value }), dependencyNameToResource),
          Array.isArray,
          pipe(
            map(
              pipe(
                switchCase(
                  isString,
                  pipe(
                    all({ key: () => key, value: identity }),
                    dependencyNameToResource
                  ),
                  isObject,
                  pipe(
                    all({
                      key: () => key,
                      value: get("name"),
                      providerName: get("provider"),
                    }),
                    dependencyNameToResource
                  ),
                  (elem) => {
                    assert(
                      false,
                      "dependency array item should be a string or an object"
                    );
                  }
                )
              )
            )
          ),
          isObject,
          pipe(
            tap(({ name, provider }) => {
              assert(name);
              assert(provider);
              assert(isString(provider));
            }),
            all({
              key: () => key,
              value: get("name"),
              providerName: get("provider"),
            }),
            dependencyNameToResource
          ),
          identity
        )
      )(),
    ]),
    filterOut(isEmpty)
  );

const makeGetDependencies = ({
  dependencies,
  config,
  provider,
  spec,
  mapDependenciesNameToResource,
}) =>
  pipe(
    () => dependencies,
    unless(isFunction, (dependencies) => () => ({ ...dependencies })),
    (dep) => () => dep({ config, resources: provider.resources() }),
    (dep) => () =>
      mapDependenciesNameToResource(
        dep({ config, resources: provider.resources() })
      )
  );

const makeGetResourceName = ({
  spec,
  resourceName,
  resourceNameToString,
  dependencies,
  config,
  getDependencies,
  getId,
  properties,
  provider,
  groupType,
  programOptions,
}) =>
  memoize()(
    pipe(
      switchCase(
        () => spec.inferName,
        pipe(
          tap((params) => {
            assert(
              spec.inferName,
              `resource ${spec.type} without name must implement 'inferName'`
            );
            assert(
              isFunction(
                spec.inferName({
                  programOptions,
                  resourceName: resourceNameToString(resourceName),
                  dependenciesSpec: dependencies({ config }),
                  dependencies: getDependencies(),
                })
              ),
              `spec.inferName should return a function for  ${spec.groupType}`
            );
          }),
          () => resourceName,
          resourceNameToString,
          (resourceNameString) =>
            pipe(
              () => ({
                config,
                getId,
                generatePassword,
                multiline,
              }),
              properties,
              spec.inferName({
                programOptions,
                resourceName: resourceNameString,
                dependenciesSpec: dependencies({ config }),
                dependencies: getDependencies(),
              })
            )(),
          tap((name) => {
            assert(name, `empty inferName for ${spec.groupType}`);
          })
        ),
        () => isFunction(resourceName),
        pipe(all({ config: () => provider.getConfig() }), resourceName),
        () => isString(resourceName),
        () => resourceName,
        (resourceName) => {
          assert(
            false,
            `resource name ${JSON.stringify(
              resourceName
            )} is neither empty, nor a string, nor a function, ${
              spec.groupType
            }`
          );
        }
      ),
      tap((name) => {
        assert(name, `resource name is empty for ${groupType}`);
      })
    )
  );

const makeToString =
  ({
    spec,
    provider,
    type,
    group,
    getResourceName,
    meta,
    getDependencies,
    properties,
  }) =>
  () =>
    spec.resourceKey({
      providerName: provider.name,
      type,
      group,
      name: getResourceName(),
      meta,
      dependencies: getDependencies(),
      properties,
    });

const makeResolveDependencies =
  ({ toString }) =>
  ({ dependencies, dependenciesMustBeUp = false }) =>
    pipe(
      tap(() => {
        assert(isFunction(dependencies));
      }),
      dependencies,
      filter(or(isNotEmpty /*, not(isString)*/)),
      map(
        switchCase(
          isEmpty,
          () => {
            logger.error(`${toString()} has undefined dependencies`);
          },
          isString,
          identity,
          // Recursive
          not(get("getLive")),
          tryCatch(
            (dependency) =>
              pipe(
                {
                  dependencies: () => dependency,
                  dependenciesMustBeUp,
                },
                makeResolveDependencies({ toString })
              ),
            (error, dependency) =>
              pipe(
                tap(() => {
                  logger.error(
                    `resolveDependencies: ${toString()}, dep ${dependency.toString()}, error: ${tos(
                      error
                    )}`
                  );
                }),
                all({
                  error: pipe(() => ({ error }), convertError),
                })
              )()
          ),
          (dependency) =>
            tryCatch(
              pipe(
                () => dependency,
                switchCase(
                  // TODO readOnly : spec.findResource, useDefault: spec.findDefault
                  () => dependency.filterLives,
                  pipe(() => ({ deep: true }), dependency.resolveConfig),
                  pipe(
                    () => ({}),
                    dependency.findLive,
                    // A default resource may only exist once it is asked for:
                    // the keys of the AWS services for instance
                    when(
                      and(
                        isEmpty,
                        () => dependenciesMustBeUp,
                        () => dependency.isDefault
                      ),
                      pipe(() => ({ deep: true }), dependency.getLive)
                    )
                  )
                ),
                tap.if(
                  and(
                    () => dependenciesMustBeUp,
                    not(pipe(objOf("live"), dependency.isUp))
                  ),
                  pipe(
                    () => ({
                      message: `${toString()} dependency ${dependency.toString()} is not up`,
                    }),
                    reject
                  )
                ),
                all({
                  resource: () => dependency,
                  config: pipe(
                    (live) => ({
                      deep: true,
                      live,
                    }),
                    dependency.resolveConfig
                  ),
                  live: identity,
                })
              ),
              pipe(
                tap((error) => {
                  logger.error(`resolveDependencies: ${tos(error)}`);
                }),
                (error) => ({
                  item: { resource: dependency.toString() },
                  error: convertError({ error }),
                })
              )
            )()
        )
      ),
      tap.if(
        some(get("error")),
        pipe(
          tap(() => {
            logger.error(
              `resolveDependencies ${toString()} error in resolveDependencies`
            );
          }),
          filter(get("error")),
          // The dependencies are an object: { subnets, launchConfiguration }
          values,
          all({
            message: pipe(
              pluck("error.message"),
              join("\n"),
              tap((message) => {
                logger.debug(
                  `resolveDependencies ${toString()}, error message: ${message}`
                );
              })
            ),
            errorClass: "Dependency",
            results: identity,
          }),
          reject
        )
      )
    )();

const mergeProperties = mergeWith({
  customizer: switchCase(Array.isArray, (_, incoming) => incoming, undefined),
});

const withDefaultProperties = (spec) =>
  pipe(
    (properties) => [spec.propertiesDefault, properties],
    mergeProperties,
    deepDefaults(spec.propertiesDefaultArray)
  );

// Offline: the properties of the infrastructure code
const makeGetProperties =
  ({ spec, provider, properties, getId }) =>
  () =>
    pipe(
      provider,
      all({
        config: callProp("getConfig"),
        getId: () => getId,
        generatePassword: () => generatePassword,
        multiline: () => multiline,
      }),
      properties,
      (properties = {}) => properties,
      withDefaultProperties(spec)
    );

// Offline, unlike the cost of a plan
const makeGetCost =
  ({ spec, config, getDependencies, getProperties }) =>
  () =>
    spec.cost({ config, dependencies: getDependencies() })(getProperties());

const makeResolveConfig =
  ({
    getClient,
    getResourceName,
    getDependencies,
    resolveDependencies,
    filterLives,
    provider,
    type,
    group,
    properties,
    getId,
    resourceNameToString,
    resourceName,
    meta,
    namespace,
    spec,
    programOptions,
    config,
  }) =>
  ({ live, resolvedDependencies, deep = false } = {}) =>
    pipe(
      tap(() => {
        // logger.debug(
        //   `resolveConfig ${toString()}, ${JSON.stringify({
        //     deep,
        //     hasLive: !!live,
        //   })}`
        // );
        assert(getClient().configDefault);
      }),
      switchCase(
        not(() => deep),
        () => ({}),
        not(() => isEmpty(resolvedDependencies)),
        () => resolvedDependencies,
        pipe(
          all({
            resourceName: () => getResourceName(),
            dependencies: () => getDependencies(),
          }),
          resolveDependencies
        )
      ),
      (resolvedDependencies) =>
        switchCase(
          () => filterLives,
          pipe(
            provider.lives.getByType({
              type,
              group,
              providerName: provider.name,
            }),
            // tap((resources) => {
            //   logger.debug(
            //     `resolveConfig ${type} #resources ${size(resources)}`
            //   );
            // }),
            (resources) => ({
              name: getResourceName(),
              dependencies: resolvedDependencies,
              resources,
              configProvider: provider.config,
              live,
              lives: provider.lives,
            }),
            filterLives,
            get("live")
          ),
          pipe(
            all({
              config: () => provider.getConfig(),
              dependencies: resolvedDependencies,
              getId: () => getId,
              generatePassword: () => generatePassword,
              multiline: () => multiline,
            }),
            properties,
            (properties = {}) =>
              getClient().configDefault({
                name: getResourceName(),
                resourceName: resourceNameToString(resourceName),
                meta,
                namespace,
                properties: withDefaultProperties(spec)(properties),
                dependencies: resolvedDependencies,
                spec,
                live,
                lives: provider.lives,
                programOptions,
                config,
              })
          )
        )()
    )();

const makeGetLive =
  ({
    getResourceName,
    getClient,
    provider,
    namespace,
    meta,
    getDependencies,
    properties,
    resolveConfig,
    spec,
    isDefault,
    config,
    groupType,
  }) =>
  ({ deep = true, options = {}, resolvedDependencies } = {}) =>
    pipe(
      getResourceName,
      (name) =>
        getClient().getByName({
          provider,
          name,
          namespace,
          meta,
          dependencies: getDependencies(),
          resolvedDependencies,
          properties,
          resolveConfig,
          deep,
          resources: provider.getResourcesByType(spec),
          lives: provider.lives,
          config: provider.config,
          isDefault,
        }),
      unless(
        or(isEmpty, () => isEmpty(provider.lives)),
        tap(
          pipe(
            decorateLive({
              client: getClient(),
              lives: provider.lives,
              config,
              options,
            }),
            tap(
              pipe(
                all({ resource: identity, groupType }),
                provider.lives.addResource
              )
            )
          )
        )
      )
    )();

const makeFindLive =
  ({ getResourceName, provider, type, group }) =>
  ({}) =>
    pipe(
      getResourceName,
      provider.lives.getByName({
        providerName: provider.name,
        type,
        group,
      }),
      get("live"),
      tap.if(isEmpty, (live) => {
        logger.debug(
          `findLive no live for ${JSON.stringify({
            type,
            group,
            resourceName: getResourceName(),
          })}`
        );
      })
    )();

const displayProperties = ({ spec }) =>
  pipe(spec.displayResource(), hideSecrets(spec));

// Only what is displayed, without the secrets: the update computes its own diff.
const toDisplayedDiff = ({ environmentVariables }) =>
  all({
    hasDataDiff: get("hasDataDiff"),
    hasTagsDiff: get("hasTagsDiff"),
    updateNeedDestroy: get("updateNeedDestroy"),
    updateNeedRestart: get("updateNeedRestart"),
    tags: get("tags"),
    jsonDiff: diffJson({
      from: pipe(get("live"), hideSecrets({ environmentVariables })),
      to: ({ live, target }) =>
        hideSecrets({ environmentVariables, from: live })(target),
    }),
  });

const makePlanUpdate =
  ({ spec, provider, config, programOptions, getClient }) =>
  ({ resource, target, live, targetResources }) =>
    pipe(
      tap(() => {
        // logger.debug(
        //   `planUpdate resource: ${tos(resource.toJSON())}, target: ${tos(
        //     target
        //   )}, live: ${tos(live)}`
        // );
        assert(Array.isArray(targetResources));
        assert(spec.compare, `no compare for ${spec.groupType}`);
        assert(Array.isArray(spec.omitProperties));
        assert(Array.isArray(spec.omitPropertiesExtra));
      }),
      () => spec,
      assign({
        target,
        live,
        dependencies: () => resource.dependencies(),
        lives: provider.lives,
        config,
        programOptions,
        targetResources,
      }),
      spec.compare,
      tap((diff) => {
        assert(diff);
        //logger.debug(`planUpdate diff ${tos(diff)}`);
      }),
      (diff) =>
        pipe(
          () => diff,
          switchCase(
            get("hasDiff"),
            () => [
              {
                action: "UPDATE",
                resource: resource.toJSON(),
                target: displayProperties(resource)(target),
                live: displayProperties(resource)(live),
                id: getClient().findId({
                  lives: provider.lives,
                  config: provider.getConfig(),
                })(live),
                diff: toDisplayedDiff(spec)(diff),
                providerName: resource.toJSON().providerName,
              },
            ],
            () => {
              logger.info(`planUpdate diff no update`);
            }
          )
        )()
    )();

const makeGetDependencyList =
  ({ getDependencies, type }) =>
  () =>
    pipe(
      getDependencies,
      applyTo(),
      filter(and(not(isString), isNotEmpty)),
      values,
      flatten,
      //TODO filter(not(isEmpty))
      tap(
        forEach((dep) => {
          assert(dep, `dep ${type}`);
          assert(dep.type, "dep.type");
        })
      )
    )();

const makeCreate =
  ({
    getDependencies,
    getClient,
    meta,
    getResourceName,
    namespace,
    attributes,
    provider,
    programOptions,
    toString,
    getLive,
  }) =>
  ({ payload, resolvedDependencies }) =>
    pipe(
      tap(() => {
        //logger.info(`create ${tos({ resourceName: getResourceName(), type })}`);
        //logger.debug(`create ${tos({ payload })}`);
        assert(payload);
        assert(resolvedDependencies);
      }),
      //TODO
      /*tap.if(
        () => getLive({ deep: false }),
        () => {
          throw Error(`Resource ${toString()} already exists`);
        }
      ),*/
      () => getDependencies(),
      (dependencies) =>
        getClient().create({
          meta,
          name: getResourceName(),
          payload,
          namespace,
          dependencies,
          attributes,
          resolvedDependencies,
          lives: provider.lives,
          programOptions,
        }),
      () => ({
        name: `getLive ${toString()}`,
        fn: pipe(() => ({ deep: true, resolvedDependencies }), getLive),
        config: { retryCount: 10, retryDelay: 5e3 },
        isExpectedResult: isNotEmpty,
      }),
      retryCall,
      tap((live) => {
        assert(live, `no live after create ${getResourceName()}`);
        //logger.info(`created: ${toString()}`);
        //logger.debug(`created: live: ${tos(live)}`);
      })
    )();

const makeUpdateTags =
  ({ getClient, provider }) =>
  ({ diff, live }) =>
    pipe(
      tap.if(
        () => diff.hasTagsDiff,
        pipe(
          getClient,
          tap((client) => {
            assert(
              client.tagResource,
              `missing client.tagResource ${client.spec.groupType}`
            );
            assert(
              client.untagResource,
              `missing client.untagResource ${client.spec.groupType}`
            );
          }),
          (client) =>
            pipe(
              () => live,
              client.findId({
                lives: provider.lives,
                config: provider.getConfig(),
              }),
              (id) =>
                pipe(
                  //Tag
                  () => diff,
                  get("tags.targetTags"),
                  client.tagResource({ live: diff.liveIn, id }),
                  //Untag
                  () => diff,
                  get("tags.removedKeys"),
                  unless(
                    isEmpty,
                    pipe(client.untagResource({ live: diff.liveIn, id }))
                  )
                )()
            )()
        )
      )
    );

const makeUpdate =
  ({
    getLive,
    toString,
    getClient,
    getResourceName,
    getDependencies,
    provider,
    programOptions,
    spec,
    updateTags,
  }) =>
  ({ payload, diff, live, resolvedDependencies }) =>
    pipe(
      () => ({ resolvedDependencies }),
      getLive,
      tap.if(isEmpty, () =>
        Promise.reject(Error(`Resource ${toString()} does not exist`))
      ),
      tap.if(
        () => diff.hasDataDiff,
        pipe(
          getClient,
          tap((client) => {
            assert(
              client.update,
              `client ${client.spec.groupType} has no update function`
            );
          }),
          (client) => ({
            name: `update ${toString()}`,
            fn: tryCatch(
              pipe(
                all({
                  name: () => getResourceName(),
                  payload,
                  dependencies: () => getDependencies(),
                  resolvedDependencies,
                  diff,
                  live,
                  lives: provider.lives,
                  config: () => provider.getConfig(),
                  //TODO do we need that id ?
                  id: () =>
                    client.findId({
                      lives: provider.lives,
                      config: provider.getConfig(),
                    })(live),
                  programOptions,
                  compare: () => spec.compare,
                }),
                client.update
              ),
              pipe(
                tap(() => {
                  logger.error(`error updating: ${toString()}`);
                }),
                reject
              )
            ),
            isExpectedResult: () => true,
            shouldRetryOnException: client.shouldRetryOnException,
            config: provider.config,
          }),
          retryCall,
          tap((params) => {
            logger.info(`updated: ${toString()}`);
          })
        )
      ),
      updateTags({ diff, live })
    )();

const makePlanUpsert =
  ({ planUpdate, spec, config }) =>
  ({ resource, lives, targetResources }) =>
    pipe(
      tap((params) => {
        //logger.info(`planUpsert resource: ${resource.toString()}`);
        assert(lives);
        assert(targetResources);
      }),
      () => resource,
      switchCase(
        or(get("readOnly"), get("isDefault")),
        pipe(
          () => ({ deep: true }),
          resource.resolveConfig,
          switchCase(
            isEmpty,
            () => [
              {
                action: "WAIT_CREATION",
                resource: resource.toJSON(),
                providerName: resource.toJSON().providerName,
              },
            ],
            () => []
          )
        ),
        // readOnly false
        pipe(
          () => ({}),
          assign({
            live: pipe(() => ({}), resource.findLive),
          }),
          assign({
            target: pipe(
              all({ live: get("live"), deep: true }),
              resource.resolveConfig
            ),
          }),
          switchCase(
            pipe(get("live"), isEmpty),
            ({ target, live }) => [
              {
                action: "CREATE",
                resource: resource.toJSON(),
                target: displayProperties(resource)(target),
                live: resource.spec.displayResource()(live),
                cost: spec.cost({
                  config,
                  dependencies: resource.dependencies,
                })(target),
                providerName: resource.toJSON().providerName,
              },
            ],
            pipe(
              ({ live, target }) => ({
                live,
                target,
                resource,
                targetResources,
              }),
              planUpdate
            )
          )
        )
      )
    )();

const makeWaitForResourceUp =
  ({
    config,
    filterLives,
    getClient,
    getId,
    properties,
    toString,
    getResourceName,
    getDependencies,
    resolveDependencies,
  }) =>
  ({ lives }) =>
    pipe(
      tap(() => {
        assert(filterLives);
        assert(lives);
      }),
      getClient,
      // Some read only resources are never created by the cloud itself
      tap.if(get("createReadOnly"), (client) =>
        pipe(
          { config, getId },
          all({ name: () => getResourceName(), properties }),
          client.createReadOnly
        )
      ),
      // It takes 25 minutes by default, when nothing creates it
      tap(() => {
        logger.info(
          `waiting for ${toString()}: it is read only, something else must create it`
        );
      }),
      (client) => ({
        name: `waitForResourceUp ${toString()}`,
        fn: tryCatch(
          pipe(
            all({
              resources: pipe(
                () => ({ lives }),
                client.getLives,
                get("resources"),
                tap((resources) => {
                  logger.debug(
                    `waitForResourceUp: ${toString()}, #resources: ${size(
                      resources
                    )}`
                  );
                })
              ),
              resolveDependencies: pipe(
                all({
                  resourceName: () => getResourceName(),
                  dependencies: () => getDependencies(),
                }),
                resolveDependencies
              ),
            }),
            ({ resources, resolveDependencies }) => ({
              name: getResourceName(),
              resources,
              lives,
              dependencies: resolveDependencies,
            }),
            filterLives,
            tap((params) => {
              logger.debug(
                `waitForResourceUp: ${toString()}, filterLives: ${tos(params)}`
              );
            })
          ),
          pipe(
            tap((error) => {
              logger.error(
                `error waitForResourceUp: ${toString()}, error: ${tos(error)}`
              );
            }),
            reject
          )
        ),
        isExpectedResult: isNotEmpty,
        config: client.retryConfigs.isUp,
      }),
      retryCall,
      tap((params) => {
        logger.info(`waitForResourceUp: ${toString()}, done`);
      })
    )();

const makeToJSON = ({
  provider,
  groupType,
  type,
  group,
  getClient,
  namespace,
  properties,
  getResourceName,
  meta,
  readOnly,
  getDependencies,
  toString,
}) =>
  pipe(
    all({
      providerName: provider.name,
      groupType,
      type,
      group,
      namespace: () =>
        getClient().findNamespaceFromTarget({ namespace, properties }),
      name: () => getResourceName(),
      meta,
      readOnly,
      displayName: () =>
        getClient().displayNameResource({
          name: getResourceName(),
          meta,
          properties,
          dependencies: getDependencies(),
        }),
      uri: () => toString(),
    }),
    tap((json) => {
      assert(json);
    })
  );

const buildResourceObject = ({
  type,
  group,
  provider,
  getResourceName,
  namespace,
  meta,
  readOnly,
  isDefault,
  getDependencies,
  spec,
  getClient,
  toJSON,
  toString,
  attributes,
  properties,
  resolveConfig,
  getProperties,
  getCost,
  create,
  update,
  planUpsert,
  waitForResourceUp,
  filterLives,
  getLive,
  findLive,
  getDependencyList,
  resolveDependencies,
  resourceName,
}) => ({
  type,
  group,
  groupType: `${group}::${type}`,
  provider,
  get name() {
    return getResourceName();
  },
  namespace,
  meta,
  readOnly,
  isDefault,
  dependencies: getDependencies(),
  spec,
  getClient,
  toJSON,
  toString,
  attributes,
  properties,
  resolveConfig,
  getProperties,
  getCost,
  create,
  update,
  planUpsert,
  waitForResourceUp,
  filterLives,
  getLive,
  findLive,
  getDependencyList,
  resolveDependencies: ({ dependenciesMustBeUp }) =>
    pipe(
      all({
        resourceName: () => resourceName,
        dependencies: () => getDependencies(),
        dependenciesMustBeUp,
      }),
      resolveDependencies
    )(),
  isUp: ({ live }) =>
    pipe(
      tap(() => {
        assert(getClient().isInstanceUp);
      }),
      () => getClient().isInstanceUp(live),
      tap((isUp) => {
        logger.debug(
          `isUp ${type}/${getResourceName()}: ${!!isUp}, hasLive: ${!!live}`
        );
      })
    )(),
});

export const ResourceMaker = ({
  name: resourceName,
  namespace = "",
  meta,
  dependencies = () => ({}),
  readOnly,
  isDefault,
  spec,
  filterLives = switchCase(
    () => readOnly,
    () => spec.findResource,
    () => isDefault,
    () => spec.findDefault,
    undefined
  )(),
  properties = () => ({}),
  attributes = () => ({}),
  provider,
  programOptions,
}) =>
  pipe(
    tap(() => {
      assert(programOptions);
      assert(spec);
      assert(spec.groupType);
      assert(provider);
    }),
    all({
      resourceName: () => resourceName,
      namespace,
      meta,
      dependencies: () => dependencies,
      readOnly,
      isDefault,
      spec,
      type: spec.type,
      group: spec.group,
      groupType: spec.groupType,
      filterLives: () => filterLives,
      properties: () => properties,
      attributes: () => attributes,
      provider,
      programOptions,
      config: () => provider.getConfig(),
      getClient: () => () => provider.getClient(spec),
    }),
    assign({
      getId: makeGetId,
      resourceNameToString: makeResourceNameToString,
      dependencyNameToResource: makeDependencyNameToResource,
    }),
    assign({
      mapDependenciesNameToResource: makeMapDependenciesNameToResource,
    }),
    assign({
      getDependencies: makeGetDependencies,
    }),
    assign({
      getResourceName: makeGetResourceName,
    }),
    assign({
      toString: makeToString,
    }),
    assign({
      resolveDependencies: makeResolveDependencies,
    }),
    assign({
      resolveConfig: makeResolveConfig,
      getProperties: makeGetProperties,
    }),
    assign({ getCost: makeGetCost }),
    assign({
      getLive: makeGetLive,
      findLive: makeFindLive,
      planUpdate: makePlanUpdate,
      getDependencyList: makeGetDependencyList,
      updateTags: makeUpdateTags,
      toJSON: makeToJSON,
    }),
    assign({
      create: makeCreate,
      update: makeUpdate,
      planUpsert: makePlanUpsert,
      waitForResourceUp: makeWaitForResourceUp,
    }),
    buildResourceObject
  )();
