import {
  all,
  and,
  callProp,
  defaultsDeep,
  eq,
  filter,
  find,
  first,
  get,
  isEmpty,
  keys,
  last,
  map,
  not,
  pipe,
  prepend,
  tap,
  tryCatch,
} from "riocuru";
import assert from "node:assert";
import urljoin from "url-join";

import Logger from "@grucloud/core/logger.js";
const logger = Logger({ prefix: "K8sUtils" });
import { tos } from "@grucloud/core/tos.js";
import { retryCallOnError } from "@grucloud/core/Retry.js";

import { getServerUrl, createHttpClientK8s } from "./K8sCommon.js";

const toApiVersion = ({ group, versions }) =>
  `${group}/${pipe(() => versions, last, get("name"))()}`;

export { toApiVersion };

const createGetPods =
  ({ config, httpClient }) =>
  ({ namespace, labels }) =>
    pipe(
      tap(() => {
        assert(namespace);
        assert(labels);
      }),
      () => labels,
      map.entries(([key, value]) => [`labelSelector=${key}%3D${value}`]),
      keys,
      callProp("join", "&"),
      prepend(`/api/v1/namespaces/${namespace}/pods?`),
      (path) => urljoin(getServerUrl(config.kubeConfig()), path),
      (fullPath) => ({
        name: `get pods path: ${fullPath}`,
        fn: () => pipe(httpClient, callProp("get", fullPath))(),
        config,
      }),
      retryCallOnError,
      get("data.items"),
      tap((data) => {
        logger.debug(`#pods ${data.length}`);
      })
    )();

// is up if the first pod is in the Running phase
const createIsUpByPod =
  ({ getPods }) =>
  ({ metadata }) =>
    pipe(
      tap(() => {
        logger.debug(`isUpByPod ${metadata.name}`);
        assert(metadata);
      }),
      () => metadata,
      getPods,
      first,
      tap((pod) => {
        logger.debug(`pod ${tos(pod?.status)}`);
      }),
      get("status.containerStatuses"),
      find(get("state.running")),
      tap((isUp) => {
        logger.debug(`isUpByPod ${metadata.name}: ${isUp}`);
      })
    )();

const createIsUpByCrd =
  ({ config, httpClient }) =>
  ({ metadata, spec }) =>
    pipe(
      tap(() => {
        logger.debug(`isUpByCrd ${spec.names.plural}`);
        assert(metadata);
        assert(spec);
      }),
      () => `/apis/${toApiVersion(spec)}/${spec.names.plural}`,
      (path) => urljoin(getServerUrl(config.kubeConfig()), path),
      tryCatch(
        pipe(
          (path) => pipe(httpClient, callProp("get", path))(),
          eq(get("statusText"), "OK"),
          tap((status) => {
            logger.error(`isUpByCrd ${spec.names.plural} status ${status}`);
          })
        ),
        (error, path) =>
          pipe(
            tap(() => {
              logger.error(`isUpByCrd ${path}, ${error}`);
            }),
            () => false
          )()
      )
    )();

export const K8sUtils = ({ config }) =>
  pipe(
    () => ({ httpClient: pipe(() => ({ config }), createHttpClientK8s) }),
    ({ httpClient }) => ({
      isUpByPod: createIsUpByPod({
        getPods: createGetPods({ config, httpClient }),
      }),
      isUpByCrd: createIsUpByCrd({ config, httpClient }),
    })
  )();
