import assert from "assert";
import {
  all,
  assign,
  defaultsDeep,
  eq,
  flatten,
  get,
  identity,
  includes,
  isEmpty,
  isIn,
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
import { getByNameCore, rejectHttpError } from "./Common.js";
const logger = createLogger({ prefix: "CoreClient" });

const shouldRetryOnExceptionCreateDefault = pipe(
  get("error.response.status"),
  isIn([409, 429])
);

const shouldRetryOnExceptionDeleteDefault = pipe(
  get("error.response.status"),
  isIn([409, 429])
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
            undefined,
            rejectHttpError({ prefix: "getById" })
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
        rejectHttpError({ prefix: `getList ${spec.type}` })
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
        (params) =>
          tryCatch(
            pipe(
              () => params,
              tap(({ name, payload }) => {
                // logger.debug(
                //   `create ${type}/${name}, payload: ${tos(payload)}`
                // );
                assert(name);
                assert(payload);
                assert(!spec.singleton);
                assert(!spec.listOnly);
              }),
              assign({
                dependencies: ({ dependencies = () => ({}) }) => dependencies(),
              }),
              pathCreate,
              tap((path) => {
                logger.info(
                  `create ${spec.groupType}/${params.name}, path: ${path}`
                );
              }),
              (path) =>
                pipe(
                  () => ({
                    name: `create ${spec.type}/${params.name}`,
                    isExpectedException: onCreateExpectedException,
                    shouldRetryOnException: shouldRetryOnExceptionCreate,
                    fn: () =>
                      httpClient.request(path, {
                        method: verbCreate,
                        data: onCreateFilterPayload(params.payload),
                      }),
                    config: { ...config, repeatCount: 0 },
                  }),
                  retryCallOnError,
                  switchCase(
                    eq(get("response.status"), 409),
                    () => {
                      logger.error(
                        `create: already created ${type}/${params.name}, 409`
                      );
                      //TODO get by id ?
                    },
                    pipe(
                      tap((result) => {
                        assert(result);
                      }),
                      get("data"),
                      onResponseCreate({
                        name: params.name,
                        payload: params.payload,
                        httpClient,
                      }),
                      (data) =>
                        pipe(
                          () => data,
                          findTargetId({ path }),
                          tap((id) => {
                            logger.debug(
                              `create: ${spec.type}/${params.name} findTargetId ${id}`
                            );
                            assert(
                              id,
                              `no target id from result: ${tos(data)}`
                            );
                          }),
                          (id) =>
                            pipe(
                              () => ({
                                name: `create isUpById ${spec.type}/${params.name}, id: ${id}`,
                                fn: pipe(
                                  () => ({
                                    type: spec.type,
                                    name: params.name,
                                    id,
                                  }),
                                  isUpById
                                ),
                                config,
                              }),
                              retryCall,
                              () => data,
                              spec.create.postCreate({
                                name: params.name,
                                id,
                                dependencies: (
                                  params.dependencies ?? (() => ({}))
                                )(),
                                // TODO
                                //config,
                              })
                            )()
                        )()
                    )
                  )
                )()
            ),
            rejectHttpError({ prefix: `create ${type}/${params.name}` })
          )(),
      update:
        ({ isUpById }) =>
        (params) =>
          tryCatch(
            pipe(
              () => params,
              tap(({ id, name }) => {
                logger.info(`update ${tos({ type, name, id })}`);
              }),
              assign({
                dependencies: ({ dependencies = () => ({}) }) => dependencies(),
              }),
              pathUpdate,
              (path) => ({
                name: `update type ${spec.type}, path: ${path}`,
                fn: () =>
                  httpClient.request(path, {
                    method: verbUpdate,
                    data: params.payload,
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
                    name: `update type: ${spec.type}, name: ${params.name}, isDownById`,
                    fn: pipe(
                      () => ({ id: params.id, name: params.name }),
                      isUpById
                    ),
                    config,
                  }),
                  retryCall
                )
              ),
              spec.destroy.postDestroy({ name: params.name, id: params.id }),
              tap((data) => {
                logger.info(
                  `update ${tos({ name: params.name, type, id: params.id, data })} updated`
                );
              })
            ),
            rejectHttpError({ prefix: `update ${type}/${params.name}` })
          )(),
      destroy:
        ({ isDownById }) =>
        (params) =>
          tryCatch(
            pipe(
              () => params,
              tap(({ id }) => {
                //logger.info(`destroy ${tos({ type, name, id })}`);
                assert(!spec.singleton);
                assert(!spec.listOnly);
                assert(!isEmpty(id), `destroy ${type}: invalid id`);
              }),
              assign({
                dependencies: ({ dependencies = () => ({}) }) => dependencies(),
              }),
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
                    name: `destroy type: ${spec.type}, name: ${params.name}, isDownById`,
                    fn: pipe(
                      () => ({ id: params.id, name: params.name }),
                      isDownById
                    ),
                    config,
                  }),
                  retryCall
                )
              )
            ),
            rejectHttpError({ prefix: `delete ${type}/${params.name}` })
          )(),
    })
  )();
export default CoreClient;
