import assert from "assert";
import {
  assign,
  defaultsDeep,
  eq,
  flatten,
  get,
  identity,
  includes,
  isEmpty,
  map,
  not,
  pipe,
  switchCase,
  tap,
  tryCatch,
  unless,
} from "riocuru";
import createLogger from "./logger.js";
import { tos } from "./tos.js";
import { retryCall, retryCallOnError } from "./Retry.js";
import { getByNameCore, logError, httpErrorToJSON } from "./Common.js";
const logger = createLogger({ prefix: "CoreClient" });

const shouldRetryOnExceptionCreateDefault = pipe(
  get("error.response.status"),
  (status) => pipe(() => [409, 429], includes(status))()
);

const shouldRetryOnExceptionDeleteDefault = pipe(
  get("error.response.status"),
  (status) => pipe(() => [409, 429], includes(status))()
);

const CoreClient = ({
  spec,
  type,
  config,
  lives,
  httpClient,
  pathGet = ({ id }) => `/${id}`,
  pathCreate = () => `/`,
  pathDelete = ({ id }) => `/${id}`,
  pathUpdate = ({ id }) => `/${id}`,
  pathList = () => `/`,
  verbGet = "GET",
  verbList = "GET",
  verbCreate = "POST",
  verbUpdate = "PATCH",
  isInstanceUp = not(isEmpty),
  isInstanceDown = isEmpty,
  listIsExpectedException = () => false,
  configDefault = ({ name, properties }) => ({
    name,
    ...properties,
  }),
  findName = ({}) =>
    (live) =>
      pipe(
        () => live,
        get("name"),
        tap((name) => {
          assert(name, `missing name in live ${JSON.stringify(live)}`);
        })
      )(),
  findId = () => get("id"),
  findTargetId = () => get("id"),
  decorate = () => identity,
  //TODO curry
  onResponseGet = get("data"),
  onResponseList = () => identity,
  onResponseCreate = () => identity,
  onResponseDelete = identity,
  onResponseUpdate = identity,
  isDefault,
  managedByOther,
  cannotBeDeleted,
  shouldRetryOnExceptionGetById = shouldRetryOnExceptionCreateDefault,
  shouldRetryOnExceptionList = shouldRetryOnExceptionCreateDefault,
  shouldRetryOnExceptionCreate = shouldRetryOnExceptionCreateDefault,
  shouldRetryOnExceptionDelete = shouldRetryOnExceptionDeleteDefault,
  onCreateFilterPayload = identity,
  onCreateExpectedException = pipe(() => false),
  findDependencies,
  isUpById,
  isDownById,
  getList,
  getById,
  getByName,
  create,
  destroy,
}) =>
  pipe(
    tap((params) => {
      //assert(lives);
      assert(spec);
      assert(type);
      assert(config, "config");
    }),
    () => ({
      spec,
      type,
      config,
      findId,
      findDependencies,
      isInstanceUp,
      isInstanceDown,
      findName,
      isDefault,
      managedByOther,
      cannotBeDeleted: cannotBeDeleted ?? managedByOther,
      isUpById,
      isDownById,
      getList,
      getById,
      getByName,
      create,
      destroy,
      configDefault,
      httpClient,
    }),
    defaultsDeep({
      getById: ({ name, id }) =>
        tryCatch(
          pipe(
            tap(() => {
              logger.info(
                `getById ${JSON.stringify({ type: spec.type, name, id })}`
              );
              assert(!isEmpty(id), `getById ${type}: invalid id`);
              assert(!spec.listOnly);
            }),
            () => ({ id }),
            pathGet,
            (path) => ({
              name: `getById type ${spec.type}, name: ${name}, path: ${path}`,
              fn: () =>
                httpClient.request(path, {
                  method: verbGet,
                }),
              shouldRetryOnException: shouldRetryOnExceptionGetById,
              config,
            }),
            retryCallOnError,
            get("data"),
            (data) => ({ id, data }),
            onResponseGet,
            decorate({ httpClient, lives })
          ),
          switchCase(
            eq(get("response.status"), 404),
            () => {},
            (error) => {
              logError({ prefix: "getById", error });
              throw httpErrorToJSON(error);
            },
            () => {},
            undefined
          )
        )(),
      getList: tryCatch(
        pipe(
          pathList,
          unless(Array.isArray, (path) => [path]),
          map.pool(5, (path) =>
            pipe(
              () => ({
                name: `getList type: ${spec.groupType}, path ${path}`,
                fn: () =>
                  httpClient.request(path, {
                    method: verbList,
                  }),
                isExpectedException: listIsExpectedException,
                shouldRetryOnException: shouldRetryOnExceptionList,
                config,
              }),
              retryCallOnError,
              get("data"),
              onResponseList({ httpClient, lives, path }),
              switchCase(
                Array.isArray,
                map(decorate({ httpClient, lives })),
                pipe(() => [])
              )
            )()
          ),
          flatten
        ),
        (error) => {
          logError({ prefix: `getList ${spec.type}`, error });
          throw httpErrorToJSON(error);
        }
      ),
    }),
    (client) =>
      pipe(
        client,
        defaultsDeep({
          getByName: getByNameCore(client),
          // client.getById is a stage: composed, not called.
          // eslint-disable-next-line riocuru/no-eager-computed-pipe
          isUpById: pipe(client.getById, isInstanceUp),
          // eslint-disable-next-line riocuru/no-eager-computed-pipe
          isDownById: pipe(client.getById, isInstanceDown),
        })
      ),
    assign({
      create:
        ({ isUpById }) =>
        ({ name, payload, dependencies = () => ({}) }) =>
          tryCatch(
            pipe(
              tap(() => {
                // logger.debug(
                //   `create ${type}/${name}, payload: ${tos(payload)}`
                // );
                assert(name);
                assert(payload);
                assert(!spec.singleton);
                assert(!spec.listOnly);
              }),
              () => ({ dependencies: dependencies(), name, payload }),
              pathCreate,
              tap((path) => {
                logger.info(`create ${spec.groupType}/${name}, path: ${path}`);
              }),
              (path) =>
                pipe(
                  () => ({
                    name: `create ${spec.type}/${name}`,
                    isExpectedException: onCreateExpectedException,
                    shouldRetryOnException: shouldRetryOnExceptionCreate,
                    fn: () =>
                      httpClient.request(path, {
                        method: verbCreate,
                        data: onCreateFilterPayload(payload),
                      }),
                    config: { ...config, repeatCount: 0 },
                  }),
                  retryCallOnError,
                  switchCase(
                    eq(get("response.status"), 409),
                    () => {
                      logger.error(
                        `create: already created ${type}/${name}, 409`
                      );
                      //TODO get by id ?
                    },
                    pipe(
                      tap((result) => {
                        assert(result);
                      }),
                      get("data"),
                      onResponseCreate({ name, payload, httpClient }),
                      (data) =>
                        pipe(
                          () => data,
                          findTargetId({ path }),
                          tap((id) => {
                            logger.debug(
                              `create: ${spec.type}/${name} findTargetId ${id}`
                            );
                            if (!id) {
                              assert(
                                id,
                                `no target id from result: ${tos(data)}`
                              );
                            }
                          }),
                          (id) =>
                            pipe(
                              () => ({
                                name: `create isUpById ${spec.type}/${name}, id: ${id}`,
                                fn: () =>
                                  pipe(
                                    () => ({ type: spec.type, name, id }),
                                    isUpById
                                  )(),
                                config,
                              }),
                              retryCall,
                              () => data,
                              spec.create.postCreate({
                                name,
                                id,
                                dependencies: dependencies(),
                                // TODO
                                //config,
                              })
                            )()
                        )()
                    )
                  )
                )()
            ),
            (error) => {
              logError({ prefix: `create ${type}/${name}`, error });
              throw httpErrorToJSON(error);
            }
          )(),
      update:
        ({ isUpById }) =>
        ({ id, name, payload, dependencies = () => ({}) }) =>
          tryCatch(
            pipe(
              tap(() => {
                logger.info(`update ${tos({ type, name, id })}`);
              }),
              () => ({ id, name, payload, dependencies: dependencies() }),
              pathUpdate,
              (path) => ({
                name: `update type ${spec.type}, path: ${path}`,
                fn: () =>
                  httpClient.request(path, {
                    method: verbUpdate,
                    data: payload,
                  }),
                isExpectedResult: () => true,
                config: { ...config, repeatCount: 0 },
              }),
              retryCallOnError,
              get("data"),
              onResponseUpdate,
              tap(
                pipe(
                  () => ({
                    name: `update type: ${spec.type}, name: ${name}, isDownById`,
                    fn: () => pipe(() => ({ id, name }), isUpById)(),
                    config,
                  }),
                  retryCall
                )
              ),
              spec.destroy.postDestroy({ name, id }),
              tap((data) => {
                logger.info(`update ${tos({ name, type, id, data })} updated`);
              })
            ),
            (error) => {
              logError({ prefix: `update ${type}/${name}`, error });
              throw httpErrorToJSON(error);
            }
          )(),
      destroy:
        ({ isDownById }) =>
        ({ id, name, dependencies = () => ({}) }) =>
          tryCatch(
            pipe(
              tap(() => {
                //logger.info(`destroy ${tos({ type, name, id })}`);
                assert(!spec.singleton);
                assert(!spec.listOnly);
                assert(!isEmpty(id), `destroy ${type}: invalid id`);
              }),
              () => ({ id, name, dependencies: dependencies() }),
              pathDelete,
              (path) => ({
                name: `destroy type ${spec.groupType}, path: ${path}`,
                fn: () => httpClient.delete(path),
                isExpectedResult: () => true,
                config: { ...config, repeatCount: 0 },
                isExpectedException: eq(get("response.status"), 404),
                shouldRetryOnException: shouldRetryOnExceptionDelete,
              }),
              retryCallOnError,
              get("data"),
              onResponseDelete,
              tap(
                pipe(
                  () => ({
                    name: `destroy type: ${spec.type}, name: ${name}, isDownById`,
                    fn: () => pipe(() => ({ id, name }), isDownById)(),
                    config,
                  }),
                  retryCall
                )
              )
            ),
            (error) => {
              logError({ prefix: `delete ${type}/${name}`, error });
              throw httpErrorToJSON(error);
            }
          )(),
    })
  )();
export default CoreClient;
