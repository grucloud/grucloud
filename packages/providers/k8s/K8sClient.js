import assert from "node:assert";
import urljoin from "url-join";

import {
  all,
  append,
  assign,
  callProp,
  defaultsDeep,
  eq,
  get,
  identity,
  isEmpty,
  isFunction,
  isIn,
  map,
  not,
  omit,
  pipe,
  size,
  switchCase,
  tap,
  tryCatch,
} from "riocuru";

import { retryCall, retryCallOnError } from "@grucloud/core/Retry.js";
import { tos } from "@grucloud/core/tos.js";
import { logError, httpErrorToJSON } from "@grucloud/core/Common.js";

import Logger from "@grucloud/core/logger.js";
const logger = Logger({ prefix: "K8sClient" });
import {
  createHttpClientK8s,
  getServerUrl,
  getNamespace,
  displayNameResourceNamespace,
  displayNameNamespace,
} from "./K8sCommon.js";

const findNameShort = ({ live }) =>
  pipe(
    tap(() => {
      assert(live, `findName: no live`);
    }),
    () => live,
    get("metadata.name")
  )();

const findName = () => (live) =>
  pipe(
    tap(() => {
      assert(live, `findName: no live`);
    }),
    () => live,
    get("metadata"),
    ({ name, namespace }) =>
      pipe(
        tap(() => {
          assert(name);
        }),
        () => namespace,
        switchCase(isEmpty, "", append("::")),
        append(name)
      )()
  )();

const findMeta = () => (live) =>
  pipe(
    tap(() => {
      assert(live, `findMeta: no live`);
    }),
    () => live,
    get("metadata", {}),
    tap((metadata) => {
      assert(metadata);
    })
  )();

const findId = findName;

const findNamespace = () => (live) =>
  pipe(
    tap(() => {
      assert(live, `findNamespace: no live`);
    }),
    () => live,
    get("metadata.namespace", "")
  )();

const findNamespaceFromTarget = ({ properties }) =>
  pipe({ dependencies: {} }, properties, get("live.metadata.namespace", ""));

const filterList =
  ({ type }) =>
  (data) =>
    pipe(
      data,
      get("items"),
      map(omit(["metadata.managedFields"])),
      (items) => pipe(data, assign({ type: () => type, items: () => items }))
    );

const rejectHttpLog =
  ({ message, wrapError = identity }) =>
  (error) =>
    pipe(
      tap(() => {
        logError({ prefix: message, error });
      }),
      () => httpErrorToJSON(error),
      wrapError,
      (err) => Promise.reject(err)
    )();

export default ({
  spec,
  config,
  configDefault,
  pathList,
  pathGet,
  pathGetStatus,
  pathCreate,
  pathDelete,
  pathUpdate,
  displayNameResource = displayNameResourceNamespace,
  displayName = displayNameNamespace,
  isInstanceUp = not(isEmpty),
  cannotBeDeleted = () => () => false,
  findDependencies,
}) =>
  pipe(
    tap(() => {
      assert(spec);
      assert(spec.type);
      assert(config);
      assert(config.accessToken);
      assert(config.kubeConfig);
      assert(pathList);
      assert(pathGet);
      assert(spec.providerName);
    }),
    () => ({
      kubeConfig: config.kubeConfig,
      type: spec.type,
      httpClient: pipe(() => ({ config }), createHttpClientK8s),
    }),
    assign({
      getList: ({ kubeConfig, type, httpClient }) =>
        tryCatch(
          pipe(
            tap(() => {
              logger.debug(`getList k8s ${type}`);
            }),
            pathList,
            (path) => urljoin(getServerUrl(kubeConfig()), path),
            (fullPath) => ({
              name: `getList type: ${type}, path ${fullPath}`,
              fn: () => pipe(httpClient, callProp("get", fullPath))(),
              isExpectedException: pipe(
                tap((ex) => {
                  logger.info(`getList  type: ${type}, ex: ${ex}`);
                }),
                eq(get("response.status"), 404),
                tap((result) => {
                  logger.info(
                    `getList type: ${type} isExpectedException ${result}`
                  );
                })
              ),
              config,
            }),
            retryCallOnError,
            get("data", []),
            filterList({ type }),
            tap(({ items }) => {
              logger.info(`getList k8s ${type}, #items ${size(items)}`);
            })
          ),
          rejectHttpLog({ message: `getList ${type}`, wrapError: Error })
        ),
      getByKey:
        ({ kubeConfig, type, httpClient }) =>
        ({ name, namespace, resolvePath }) =>
          tryCatch(
            pipe(
              tap(() => {
                logger.info(`getByKey ${JSON.stringify({ name, namespace })}`);
                //assert(name);
                //assert(namespace);
              }),
              () => ({ name, namespace }),
              resolvePath,
              (path) => urljoin(getServerUrl(kubeConfig()), path),
              (fullPath) => ({
                name: `getByKey type ${type}, name: ${name}, path: ${fullPath}`,
                fn: () => pipe(httpClient, callProp("get", fullPath))(),
                config,
              }),
              retryCallOnError,
              get("data"),
              tap((data) => {
                logger.debug(`getByKey result ${name}: ${tos(data.status)}`);
              })
            ),
            switchCase(
              eq(get("response.status"), 404),
              undefined,
              rejectHttpLog({ message: "getByKey" })
            )
          )(),
    }),
    assign({
      getByName:
        ({ getByKey }) =>
        ({ name, dependencies, properties = ({}) => ({}) }) =>
          pipe(
            tap(() => {
              assert(isFunction(dependencies));
            }),
            () => ({ dependencies: {} }),
            properties,
            all({
              resolvePath: () => pathGet,
              name: get("metadata.name", name),
              namespace: get("metadata.namespace"),
            }),
            getByKey
          )(),
      getById:
        ({ getByKey }) =>
        ({ live }) =>
          getByKey({
            resolvePath: pathGetStatus ?? pathGet,
            name: findNameShort({ live }),
            namespace: pipe(live, findMeta(), get("namespace")),
          }),
    }),
    assign({
      create:
        ({ kubeConfig, type, httpClient, getById }) =>
        ({ name, payload, dependencies }) =>
          tryCatch(
            pipe(
              tap(() => {
                logger.info(
                  `create ${type}::${name}, payload: ${tos(payload)}`
                );
                assert(name);
                assert(payload);
              }),
              () => ({
                name,
                apiVersion: payload.apiVersion,
                namespace: payload.metadata.namespace,
              }),
              pathCreate,
              tap((path) => {
                logger.info(`create ${type}/${name}, path: ${path}`);
              }),
              (path) => urljoin(getServerUrl(kubeConfig()), path),
              (fullPath) => ({
                name: `create ${type}/${name} path: ${fullPath}`,
                fn: () => pipe(httpClient, callProp("post", fullPath, payload))(),
                config,
                shouldRetryOnException: ({ error }) =>
                  pipe(
                    () => error,
                    get("response.status"),
                    //TODO 404 on Create ?
                    isIn([404, 500]),
                    tap((retry) => {
                      logger.info(
                        `shouldRetryOnException create ${type}/${name}, status: ${error.status}, retry: ${retry}`
                      );
                    })
                  )(),
              }),
              retryCallOnError,
              tap((result) => {
                logger.info(
                  `created ${type}/${name}, status: ${result.status}`
                );
              }),
              get("data"),
              tap((live) =>
                pipe(
                  () => ({
                    name: `create ${type}, name: ${name}, isUpById`,
                    fn: () => pipe({ live }, getById, isInstanceUp),
                    config: { retryDelay: 5e3, retryCount: 5 * 12e3 },
                  }),
                  retryCall
                )()
              )
            ),
            rejectHttpLog({ message: `create ${type}/${name}` })
          )(),
      update:
        ({ kubeConfig, type, httpClient }) =>
        ({ name, payload, dependencies, live, diff }) =>
          tryCatch(
            pipe(
              tap(() => {
                logger.info(`update ${type}/${name}, diff: ${tos(diff)}`);
                assert(name);
                assert(payload);
                assert(live);
                assert(payload.metadata.name);
              }),
              all({
                fullPath: pipe(
                  () => ({
                    name: payload.metadata.name,
                    namespace:
                      payload.metadata.namespace ??
                      getNamespace(dependencies().namespace),
                  }),
                  pathUpdate,
                  tap((path) => {
                    logger.info(`update ${type}/${name}, path: ${path}`);
                  }),
                  (path) => urljoin(getServerUrl(kubeConfig()), path)
                ),
                data: pipe(
                  () => payload,
                  defaultsDeep(pipe(live, omit(["status"])))
                ),
              }),
              ({ fullPath, data }) => ({
                name: `update ${type}/${name} path: ${fullPath}`,
                fn: () => pipe(httpClient, callProp("put", fullPath, data))(),
                config,
              }),
              retryCallOnError,
              tap((result) => {
                logger.info(
                  `updated ${type}/${name}, status: ${result.status}`
                );
                logger.debug(
                  `updated ${type}/${name} data: ${tos(result.data)}`
                );
              }),
              get("data")
            ),
            rejectHttpLog({ message: `update ${type}/${name}` })
          )(),
      destroy:
        ({ kubeConfig, type, httpClient, getById }) =>
        ({ live }) =>
          tryCatch(
            pipe(
              tap(() => {
                assert(!isEmpty(live), `destroy invalid live`);
              }),
              all({
                name: pipe(() => ({ live }), findNameShort),
                namespace: () => findMeta()(live).namespace,
              }),
              tap((params) => {
                logger.info(`destroy k8s ${JSON.stringify({ params })}`);
              }),
              pathDelete,
              //TODO check gracePeriodSeconds
              (path) =>
                urljoin(
                  getServerUrl(kubeConfig()),
                  path,
                  "?gracePeriodSeconds=10"
                ),
              (fullPath) => ({
                name: `destroy type ${type}, path: ${fullPath}`,
                fn: () => pipe(httpClient, callProp("delete", fullPath))(),
                config,
              }),
              retryCallOnError,
              get("data"),
              tap((data) => {
                logger.info(
                  `destroy ${JSON.stringify({ type, data })} destroyed`
                );
              }),
              tap(
                pipe(
                  () => ({
                    name: `destroy ${type}, name: ${findName({
                      live,
                    })}, isDownById`,
                    fn: () => pipe({ live }, getById, isEmpty),
                    config: { retryDelay: 5e3, retryCount: 5 * 12e3 },
                  }),
                  retryCall
                )
              )
            ),
            rejectHttpLog({ message: `delete ${type} ${tos({ live })}` })
          )(),
    }),
    ({ getByName, getList, getById, create, update, destroy }) => ({
      spec,
      displayName,
      displayNameResource,
      findName,
      findMeta,
      getByName,
      findId,
      getList,
      getById,
      create,
      update,
      destroy,
      cannotBeDeleted,
      configDefault,
      findDependencies,
      findNamespace,
      findNamespaceFromTarget,
    })
  )();
