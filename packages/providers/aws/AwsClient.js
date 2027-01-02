import assert from "node:assert";
import {
  compose,
  sortKeys,
  all,
  and,
  assign,
  defaultsDeep,
  filter,
  filterOut,
  first,
  flatMap,
  flatten,
  get,
  identity,
  includes,
  isEmpty,
  isFunction,
  isIn,
  isObject,
  map,
  not,
  omit,
  or,
  pipe,
  size,
  some,
  switchCase,
  tap,
  tryCatch,
  unless,
  when,
  reject,
  isNil,
  isNotEmpty,
} from "riocuru";
import util from "node:util";

import Logger from "@grucloud/core/logger.js";
const logger = Logger({ prefix: "AwsClient" });
import { formatDates } from "@grucloud/core/utils/deepReject.js";
import { retryCall } from "@grucloud/core/Retry.js";
import { assignTagsSort, createEndpoint } from "./AwsCommon.js";
import { readPages } from "./paging.js";
import { createWaitLogger } from "./waitLogger.js";

// AWS may still not find a resource that it just returned: some types are read again after a delay.
// The AWS Emulator has a single server, there is nothing to wait for.
const omitRepeatOnEmulator = when(
  and(Boolean, () => process.env.AWS_ENDPOINT_URL),
  omit(["repeatCount", "repeatDelay"])
);

const shouldRetryOnExceptionMessagesDefaults = [
  "Service Unavailable. Please try again later",
];
const sortResponse = sortKeys.deep({
  exclude: [
    "policy",
    "Policy",
    "AssumeRolePolicyDocument",
    "PolicyDocument",
    "policyText",
  ],
});

const shouldRetryOnExceptionCodesDefault =
  (shouldRetryOnExceptionCodes) =>
  ({ error, name }) =>
    pipe(
      tap(() => {
        assert(error.name);
        logger.debug(
          `shouldRetryOnExceptionCodesDefault ${name} ${error.message}`
        );
      }),
      () => shouldRetryOnExceptionCodes,
      includes(error.name)
    )();

const shouldRetryOnExceptionMessagesDefault =
  (shouldRetryOnExceptionMessages) =>
  ({ error, name }) =>
    pipe(
      tap(() => {
        assert(error.message);
        logger.debug(
          `shouldRetryOnExceptionMessagesDefault  ${name} ${util.inspect(
            error
          )}`
        );
      }),
      () => shouldRetryOnExceptionMessages,
      some((message) => pipe(() => error.message, includes(message))())
    )();

const shouldRetryOnExceptionDefault = ({
  shouldRetryOnExceptionCodes,
  shouldRetryOnExceptionMessages,
}) =>
  or(
    shouldRetryOnExceptionCodesDefault(shouldRetryOnExceptionCodes),
    shouldRetryOnExceptionMessagesDefault([
      ...shouldRetryOnExceptionMessages,
      ...shouldRetryOnExceptionMessagesDefaults,
    ])
  );

const keepResponseFields = filter.deep(
  and(
    not(isNil),
    not((value, key) => key.startsWith("__"))
  )
);

const cleanResponse = compose(formatDates, keepResponseFields);

// The items of a page, found at getParam, or the page itself
const readItems = (getParam) =>
  pipe(
    when(() => getParam, get(getParam)),
    switchCase(
      Boolean,
      unless(Array.isArray, (item) => [item]),
      () => []
    )
  );

const clientGetById =
  ({ spec: { type }, config, endpoint, getContext, getEndpointConfig }) =>
  ({
    method,
    pickId = identity,
    extraParams = {},
    getField,
    decorate = () => identity,
    ignoreErrorCodes = [],
    ignoreErrorMessages = [],
    sortKey = false,
  }) =>
  ({ lives }) =>
  (live) =>
    pipe(
      tap(() => {
        assert(method);
        //logger.debug(`getById ${type}`);
        //assert(lives);
      }),
      tryCatch(
        pipe(
          () => live,
          pickId,
          defaultsDeep(extraParams),

          (params) => endpoint(getEndpointConfig(getContext()))[method](params),

          when(() => getField, get(getField)),

          when(Array.isArray, first),
          unless(
            isEmpty,
            pipe(
              decorate({
                live,
                endpoint,
                lives,
                config,
                endpointConfig: getEndpointConfig(getContext()),
              }),
              cleanResponse,
              when(() => sortKey, sortResponse),
              assignTagsSort
            )
          )
        ),
        // Error
        pipe(
          switchCase(
            or(
              ({ message }) =>
                pipe(
                  () => ignoreErrorMessages,
                  some((ignoreMessage) =>
                    pipe(() => message, includes(ignoreMessage))()
                  )
                )(),
              ({ name, code }) =>
                pipe(
                  () => ignoreErrorCodes,
                  or(includes(name), includes(code))
                )()
            ),
            undefined,
            pipe(
              tap((error) => {
                logger.error(
                  `getById ${type} name: ${error.name}, message: ${
                    error.message
                  }, error: ${util.inspect(
                    error
                  )}, ignoreErrorMessages: ${ignoreErrorMessages}, ignoreErrorCodes: ${ignoreErrorCodes}`
                );
              }),
              reject
            )
          )
        )
      )
    )();

const clientGetList =
  ({
    spec,
    spec: { groupType },
    config,
    endpoint,
    getContext,
    getEndpointConfig,
  }) =>
  ({
    method,
    getParam,
    transformListPre = () => identity,
    transformListPost = () => identity,
    decorate = () => identity,
    filterResource = () => true,
    extraParam = {},
    enhanceParams = () => identity,
    ignoreErrorCodes = [
      "AccessDeniedException",
      "InvalidAccessException",
      "BadRequestException",
      "ResourceNotFoundException",
      "PermanentRedirect",
      "InvalidAction",
      "BadRequest",
      "ForbiddenException",
      "AWSOrganizationsNotInUseException",
    ],
    getById,
    paging,
    noSortKey = false,
  }) =>
  ({ lives, params = {} } = {}) =>
    pipe(
      tryCatch(
        pipe(
          tap(() => {
            assert(method, `no method for ${spec.groupType}`);
            //assert(getParam);
            //assert(isFunction(endpoint(getEndpointConfig(getContext()))[method]));
          }),
          () => params,
          defaultsDeep(extraParam),
          defaultsDeep(enhanceParams({ config })()),
          // tap((params) => {
          //   logger.debug(
          //     `getList ${groupType}, method: ${method}, params: ${JSON.stringify(
          //       params
          //     )}`
          //   );
          // }),
          (params) => ({
            paging,
            list: (token) =>
              endpoint(getEndpointConfig(getEndpointConfig(getContext())))[
                method
              ]({ ...params, ...token }),
          }),
          readPages,
          flatMap(readItems(getParam)),

          transformListPre({ lives, endpoint, config }),
          filter(filterResource),

          map((item, index) =>
            pipe(
              () => item,
              decorate({
                lives,
                index,
                endpoint,
                getById: getById?.({ lives, config }),
                config,
              }),

              unless(() => noSortKey, sortResponse),

              cleanResponse
            )()
          ),
          transformListPost({ lives, endpoint }),

          map(assignTagsSort),
          tap((items) => {
            assert(Array.isArray(items));
            //logger.info(`getList ${groupType} #items ${size(items)}`);
          }),
          filterOut(isEmpty),
          tap((items) => {
            assert(Array.isArray(items));
            //logger.info(`getList ${groupType} final #items ${size(items)}`);
          })
        ),
        pipe(
          switchCase(
            (error) =>
              pipe(
                () => ignoreErrorCodes,
                or(includes(error.name), includes(error.code))
              )(),
            pipe(() => []),
            reject
          )
        )
      )
    )();

const clientGetListWithParent =
  ({
    spec: { type, groupType },
    config,
    endpoint,
    getContext,
    getEndpointConfig,
  }) =>
  ({
    parent: { type, group },
    pickKey = identity,
    method,
    getParam,
    decorate = () => identity,
    filterParent = () => true,
    transformListPost = () => identity,
    paging,
    noSortKey = false,
  }) =>
  ({ lives, config }) =>
    pipe(
      tap(() => {
        logger.debug(`getListWithParent ${group}::${type}`);
        assert(lives);
        assert(config);
      }),
      lives.getByType({ providerName: config.providerName, type, group }),
      tap((parents) => {
        logger.debug(`getListWithParent ${type} #parents: ${size(parents)}`);
      }),
      filter(filterParent),
      flatMap(({ live, name, managedByOther }) =>
        pipe(
          () => live,
          switchCase(
            not(() => isEmpty(method)),
            pipe(
              pickKey,

              tryCatch(
                pipe(
                  (params) => ({
                    paging,
                    list: (token) =>
                      endpoint(getEndpointConfig(getContext()))[method]({
                        ...params,
                        ...token,
                      }),
                  }),
                  readPages,
                  flatMap(
                    pipe(
                      when(() => getParam, get(getParam)),
                      switchCase(
                        Array.isArray,
                        pipe(
                          map(
                            decorate({
                              name,
                              parent: live,
                              lives,
                              endpoint,
                              config,
                            })
                          ),

                          when(pipe(first, Array.isArray), flatten)
                        ),
                        pipe(
                          decorate({
                            name,
                            parent: live,
                            lives,
                            endpoint,
                            config,
                          }),

                          unless(Array.isArray, (result) => [result])
                        )
                      )
                    )
                  )
                ),
                // TODO only ignore the expected errors: the items of this parent are not listed
                (error) => {
                  logger.error(
                    `getListWithParent ${groupType}, parent: ${name}, method: ${method}, ignored error: ${util.inspect(
                      error
                    )}`
                  );
                }
              )
            ),
            pipe(
              decorate({
                name,
                managedByOther,
                parent: live,
                lives,
                endpoint,
                config,
              }),
              unless(Array.isArray, (result) => [result])
            )
          ),

          transformListPost({ lives, endpoint })
        )()
      ),
      filterOut(isEmpty),
      unless(() => noSortKey, map(sortResponse)),
      map(cleanResponse),
      tap((items) => {
        logger.debug(`getListWithParent ${type} #items ${size(items)}`);
      })
    )();

const clientCreate =
  ({ spec: { groupType }, config, endpoint, getContext, getEndpointConfig }) =>
  ({
    method,
    filterPayload = identity,
    configIsUp,
    pickCreated = () => identity,
    pickId,
    getById,
    isInstanceUp = isNotEmpty,
    isInstanceError = () => false,
    getErrorMessage = () => "error",
    shouldRetryOnExceptionCodes = [],
    shouldRetryOnExceptionMessages = [],
    shouldRetryOnException = () => false,
    isExpectedException = () => false,
    postCreate = () => identity,
  }) =>
  ({
    name,
    payload,
    programOptions,
    resolvedDependencies,
    dependencies,
    lives,
  }) =>
    pipe(
      tap(() => {
        logger.info(
          `create ${groupType}, ${name}, ${
            config.region
          }, configIsUp: ${JSON.stringify(configIsUp)}`
        );
        assert(method);
        assert(pickCreated);
      }),
      () => ({
        name: `create ${groupType} ${name}`,
        fn: pipe(
          () => payload,
          filterPayload,

          endpoint(getEndpointConfig(getContext()))[
            pipe(
              () => method,
              when(isFunction, (method) => method()(payload))
            )()
          ],
          tap((params) => {
            logger.debug(
              `create ${groupType}, name: ${name}, response: ${JSON.stringify(
                params
              )}`
            );
          })
        ),
        config,
        isExpectedException,
        shouldRetryOnException: or(
          shouldRetryOnException,
          shouldRetryOnExceptionDefault({
            shouldRetryOnExceptionCodes,
            shouldRetryOnExceptionMessages,
          })
        ),
      }),
      retryCall,
      // Nothing is returned after an expected exception: the resource already exists.
      unless(Boolean, () => payload),
      (created) =>
        pipe(
          () => created,
          pickCreated({
            endpoint,
            pickId, //TODO remove
            payload,
            name,
            resolvedDependencies,
          }),
          tap((params) => {
            assert(
              isObject(params),
              `create pickCreated should return an object`
            );
            // logger.debug(
            //   `create isUpById: ${name}, ${JSON.stringify(params)}`
            // );
            logger.debug(`create ${groupType} isUpById: ${name}`);
          }),
          tap.if(
            () => isFunction(getById),
            pipe(
              (params) => ({
                name: `isUpById: ${name}`,
                fn: pipe(
                  () => params,
                  getById({ lives, config }),
                  createWaitLogger({
                    title: `isUpById ${groupType} ${name}`,
                    logger,
                  }),
                  switchCase(
                    isInstanceUp,
                    identity,
                    isInstanceError,
                    pipe(
                      (live) =>
                        Object.assign(new Error(getErrorMessage(live)), {
                          live,
                        }),
                      reject
                    ),
                    false
                  )
                ),
                config: omitRepeatOnEmulator(configIsUp),
              }),
              retryCall
            )
          ),
          postCreate({
            name,
            payload,
            created,
            programOptions,
            resolvedDependencies,
            dependencies,
            lives,
            config,
            endpoint,
            getById: getById?.({ lives, config }),
          }),
          tap(() => {
            logger.info(`created ${groupType}, ${name}`);
          })
        )()
    )();

const clientUpdate =
  ({ spec, spec: { type }, config, endpoint, getContext, getEndpointConfig }) =>
  ({
    preUpdate = () => identity,
    postUpdate = () => identity,
    method,
    config,
    pickId = () => ({}),
    extraParam = {},
    filterParams = ({ pickId, payload, diff, live }) =>
      pipe(
        () => diff,
        get("liveDiff.updated", {}),
        defaultsDeep(pipe(diff, get("liveDiff.added", {}))),
        defaultsDeep(pickId(live))
      )(),
    getById,
    isInstanceUp = identity,
    filterAll = () => identity,
    shouldRetryOnExceptionCodes = [],
    shouldRetryOnExceptionMessages = [],
    shouldRetryOnException = () => false,
    isExpectedException = () => false,
  }) =>
  ({ name, payload, diff, live, lives, compare, programOptions }) =>
    pipe(
      tap(() => {
        assert(method);
        assert(pickId);
        assert(compare);
        logger.info(`update type: ${type}, method: ${method}, name: ${name}`);
        // logger.debug(
        //   `${JSON.stringify({
        //     payload,
        //     live,
        //     diff,
        //   })}`
        // );
      }),
      () => live,
      preUpdate({ endpoint, name, payload, diff, programOptions }),
      () => ({ pickId, extraParam, payload, diff, live }),
      filterParams,

      defaultsDeep(extraParam),

      tryCatch(
        pipe(
          (input) => ({
            name: `update ${type} ${name}`,
            fn: pipe(
              () => input,
              endpoint(getEndpointConfig(getContext()))[method]
            ),
            config,
            isExpectedException,
            shouldRetryOnException: or(
              shouldRetryOnException,
              shouldRetryOnExceptionDefault({
                shouldRetryOnExceptionCodes,
                shouldRetryOnExceptionMessages,
              })
            ),
          }),
          retryCall,
          tap.if(
            () => isFunction(getById),
            pipe(
              () => ({
                name: `isUpById: ${name}`,
                fn: pipe(
                  () => live,
                  getById({ lives, config }),
                  createWaitLogger({
                    title: `isUpdated ${type} ${name}`,
                    logger,
                  }),
                  filterAll({ name }),
                  and(
                    isInstanceUp,
                    pipe(
                      (live) => ({
                        ...spec,
                        live,
                        target: filterAll({ name })(payload),
                      }),
                      compare,
                      tap((diff) => {
                        logger.debug(
                          `updating ${type}, ${name}, diff: ${JSON.stringify(
                            diff,
                            null,
                            4
                          )}`
                        );
                      }),
                      not(get("hasDataDiff"))
                    )
                  )
                ),
                config,
              }),
              retryCall
            )
          )
        ),
        (error, params) =>
          pipe(
            tap(() => {
              logger.debug(
                `error updating ${type}, ${name}, ${JSON.stringify(params)}`
              );
            }),
            () => Promise.reject(error)
          )()
      ),
      postUpdate({ endpoint, name, live, payload, diff, programOptions }),
      tap(() => {
        logger.info(`updated ${type}, ${name}`);
      })
    )();

// Some EC2 calls succeed and list what they refused to delete in Unsuccessful.
// The code is the name of the error, as for the errors that the SDK throws.
// The deletion is tried again, unless the resource is already gone.
const rejectUnsuccessful = pipe(
  get("Unsuccessful"),
  unless(
    isEmpty,
    pipe(
      first,
      ({ ResourceId, Error: { Code, Message } }) =>
        Object.assign(new Error(`${ResourceId}: ${Code}, ${Message}`), {
          name: Code,
          isUnsuccessful: true,
        }),
      tap(({ message }) => {
        logger.info(`refused to delete ${message}`);
      }),
      reject
    )
  )
);

const clientDestroy =
  ({
    spec: { type, groupType },
    config,
    endpoint,
    getContext,
    getEndpointConfig,
  }) =>
  ({
    preDestroy = () => identity,
    postDestroy = () => identity,
    pickId,
    enhanceParams = () => identity,
    extraParam = {},
    method,
    getById,
    isInstanceDown = isEmpty,
    isInstanceError = () => false,
    ignoreError = () => false,
    ignoreErrorCodes = [],
    ignoreErrorMessages = [],
    shouldRetryOnExceptionCodes = [],
    shouldRetryOnExceptionMessages = [],
    shouldRetryOnException = pipe(
      get("error.name"),
      isIn(["ResourceInUseException", "DeleteConflict", "DependencyViolation"])
    ),
    isExpectedResult,
    configIsDown,
  }) =>
  ({ name, live, lives }) =>
    pipe(
      tap(() => {
        // logger.debug(`destroy ${type}, ${name}`);
        assert(isFunction(pickId), `no pickId for destroy ${groupType}`);
        assert(method);
        assert(ignoreError);
      }),
      tryCatch(
        pipe(
          () => live,
          preDestroy({
            name,
            lives,
            config,
            endpoint,
            getById: getById?.({ lives, config }),
          }),

          pickId,
          tap((params) => {
            logger.debug(`destroy ${type}, ${name} ${JSON.stringify(params)}`);
          }),
          defaultsDeep(extraParam),
          enhanceParams({ config }),
          (params) => ({
            name: `destroying ${type}`,
            fn: pipe(
              () => params,

              endpoint(getEndpointConfig(getContext()))[method],
              tap(rejectUnsuccessful),
              () => live,
              tap(postDestroy({ name, endpoint, lives, config })),
              when(
                () => isFunction(getById),
                pipe(
                  () => ({
                    name: `isDestroyed ${type}`,
                    fn: pipe(
                      () => live,

                      getById({ lives, config }),
                      unless(
                        isEmpty,
                        createWaitLogger({
                          title: `isDestroyed ${type} ${name}`,
                          logger,
                        })
                      ),
                      tap.if(
                        isInstanceError,
                        pipe(
                          tap((live) => {
                            logger.error(
                              `isInstanceError: ${JSON.stringify(
                                live,
                                null,
                                4
                              )}`
                            );
                          }),
                          (live) =>
                            Object.assign(
                              new Error(`error destroying resource ${name}`),
                              { live }
                            ),
                          reject
                        )
                      ),
                      or(isEmpty, isInstanceDown)
                    ),
                    config: configIsDown,
                  }),
                  retryCall
                )
              )
            ),
            config: configIsDown,
            isExpectedResult,
            shouldRetryOnException: or(
              shouldRetryOnException,
              and(
                get("error.isUnsuccessful"),
                not(
                  or(
                    pipe(get("error.name"), isIn(ignoreErrorCodes)),
                    pipe(get("error.code"), isIn(ignoreErrorCodes))
                  )
                )
              ),
              shouldRetryOnExceptionDefault({
                shouldRetryOnExceptionCodes,
                shouldRetryOnExceptionMessages,
              })
            ),
          }),
          retryCall
        ),
        (error = {}, params) =>
          pipe(
            tap(() => {
              logger.info(
                `error destroying ${type} ${name}, ${util.inspect({
                  params,
                  error,
                })}`
              );
            }),
            () => error,
            switchCase(
              or(
                ignoreError,
                pipe(
                  () => ignoreErrorCodes,
                  or(includes(error.name), includes(error.code))
                ),
                pipe(
                  () => ignoreErrorMessages,
                  some((message) =>
                    pipe(() => error.message, includes(message))()
                  )
                )
              ),
              pipe(() => undefined),
              pipe(
                tap(() => {
                  logger.error(error.stack);
                }),
                () => Promise.reject(error)
              )
            )
          )()
      ),
      tap((result) => {
        logger.debug(`destroy ${type} ${name} done`);
      })
    )();

const AwsClient =
  ({ spec, config, getContext = () => ({}), getEndpointConfig = () => ({}) }) =>
  (endpoint) =>
    pipe(
      tap(() => {
        assert(config);
        assert(endpoint);
      }),
      () => ({ spec, config, endpoint, getContext, getEndpointConfig }),
      all({
        getById: clientGetById,
        getList: clientGetList,
        getListWithParent: clientGetListWithParent,
        create: clientCreate,
        update: clientUpdate,
        destroy: clientDestroy,
      })
    )();

export { AwsClient };

export const createAwsResource = ({
  spec,
  config,
  model,
  findName,
  findId,
  managedByOther,
  tagResource,
  isDefault,
  untagResource,
  cannotBeDeleted,
  findNamespace,
  pickId,
  getByName = () => undefined,
  configDefault,
  findDependencies,
  getById,
  getList,
  create,
  update,
  destroy,
  createReadOnly,
  getContext = () => ({}),
  getEndpointConfig = () => ({}),
}) =>
  pipe(
    tap((params) => {
      assert(config);
      //assert(getContext);
    }),
    () => config,
    createEndpoint({
      packageName: model.package,
      entryPoint: model.client,
      regionForce: model.region,
    }),
    (endpoint) =>
      pipe(
        () => endpoint,
        AwsClient({ spec, config, getContext, getEndpointConfig }),
        (client) =>
          pipe(
            () => ({
              spec,
              getByName,
              findName,
              findId,
              findDependencies,
              isDefault,
              cannotBeDeleted,
              managedByOther,
              findNamespace,
              pickId,
              configDefault,
            }),
            // Creates a read only resource that nothing else creates
            when(
              () => createReadOnly,
              assign({
                createReadOnly: () => pipe({ endpoint }, createReadOnly),
              })
            ),
            when(
              () => tagResource,
              assign({
                tagResource: () =>
                  pipe(
                    all({
                      endpoint: () => endpoint,
                      endpointConfig: pipe(
                        () => getContext(),
                        getEndpointConfig
                      ),
                    }),
                    tagResource
                  )(),
                untagResource: () =>
                  pipe(
                    all({
                      endpoint: () => endpoint,
                      endpointConfig: pipe(
                        () => getContext(),
                        getEndpointConfig
                      ),
                    }),
                    untagResource
                  )(),
              })
            ),
            switchCase(
              () => isFunction(getById),
              assign({
                getById: pipe(() => ({ client, endpoint }), getById),
              }),
              () => isFunction(model.getById),
              assign({
                getById: pipe(() => ({ client, endpoint }), model.getById),
              }),
              () => isObject(model.getById),
              assign({
                getById: pipe(
                  ({ pickId }) => ({
                    pickId,
                    ignoreErrorCodes: model.ignoreErrorCodes,
                    ...model.getById,
                  }),
                  client.getById
                ),
              }),
              identity
            ),
            assign({
              getList: switchCase(
                () => isFunction(getList),
                pipe(
                  ({ getById }) => ({ client, endpoint, getById, config }),
                  getList
                ),
                () => isFunction(model.getList),
                pipe(
                  ({ getById }) => ({ client, endpoint, getById, config }),
                  model.getList
                ),
                () => isObject(model.getList),
                pipe(
                  ({ getById }) => ({
                    getById,
                    ...model.getList,
                  }),
                  client.getList
                ),
                pipe(
                  tap((params) => {
                    assert(true);
                  })
                )
              ),
              create: switchCase(
                () => isFunction(create),
                pipe(
                  ({ getById }) => ({ endpoint, getById, client, config }),
                  create
                ),
                () => isFunction(model.create),
                pipe(all({ getById: get("getById"), endpoint }), model.create),
                () => isObject(model.create),
                pipe(
                  ({ getById }) => ({
                    getById,
                    ...model.create,
                  }),
                  client.create
                ),
                identity
              ),
              destroy: switchCase(
                () => isFunction(destroy),
                pipe(({ getById }) => ({ endpoint, getById, client }), destroy),
                () => isFunction(model.destroy),
                pipe(all({ getById: get("getById"), endpoint }), model.destroy),
                () => isObject(model.destroy),
                pipe(
                  ({ getById }) => ({
                    getById,
                    ignoreErrorCodes: model.ignoreErrorCodes,
                    ...model.destroy,
                  }),
                  client.destroy
                ),
                identity
              ),
            }),
            assign({
              update: switchCase(
                () => isFunction(update),
                pipe(
                  ({ getById, create, destroy }) => ({
                    endpoint,
                    getById,
                    create,
                    destroy,
                    pickId,
                  }),
                  update
                ),
                () => isFunction(model.update),
                pipe(
                  ({ getById, create, destroy }) => ({
                    endpoint,
                    getById,
                    pickId,
                    create,
                    destroy,
                  }),
                  model.update
                ),
                () => isObject(model.update),
                pipe(
                  ({ getById, pickId, create, destroy }) => ({
                    pickId,
                    getById,
                    create,
                    destroy,
                    ...model.update,
                  }),
                  client.update
                ),

                identity
              ),
            }),
            assign({
              getByName: pipe(
                all({
                  getList: get("getList"),
                  findName: get("findName"),
                  getById: get("getById"),
                  endpoint: () => endpoint,
                }),
                getByName
              ),
            }),
            defaultsDeep({
              cannotBeDeleted,
              findNamespace,
            })
          )()
      )()
  )();
