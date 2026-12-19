import rubico from "rubico";
const { map, eq, tap, pipe, get, fork, and, filter, not, tryCatch } = rubico;
import rubicoX from "rubico/x/index.js";
const { first, defaultsDeep, isEmpty, find, last } = rubicoX;
import assert from "node:assert";
import urljoin from "url-join";

import Logger from "@grucloud/core/logger.js";
const logger = Logger({ prefix: "K8sUtils" });
import { tos } from "@grucloud/core/tos.js";
import { retryCallOnError } from "@grucloud/core/Retry.js";

import { getServerUrl, createAxiosMakerK8s } from "./K8sCommon.js";

const toApiVersion = ({ group, versions }) =>
  `${group}/${pipe([() => versions, last, get("name")])()}`;

export { toApiVersion };

export const K8sUtils = ({ config }) => {
  const { kubeConfig } = config;

  const axios = () => createAxiosMakerK8s({ config });

  const getPods = ({ namespace, labels }) =>
    pipe([
      tap(() => {
        assert(namespace);
        assert(labels);
      }),
      () => labels,
      map.entries(([key, value]) => [`labelSelector=${key}%3D${value}`]),
      (queries) => Object.keys(queries).join("&"),
      (query) => `/api/v1/namespaces/${namespace}/pods?${query}`,
      (path) => urljoin(getServerUrl(kubeConfig()), path),
      (fullPath) =>
        retryCallOnError({
          name: `get pods path: ${fullPath}`,
          fn: () => axios().get(fullPath),
          config,
        }),
      get("data.items"),
      tap((data) => {
        logger.debug(`#pods ${data.length}`);
      }),
    ])();
  // is up if the first pod is in the Running phase
  const isUpByPod = ({ metadata }) =>
    pipe([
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
      }),
    ])();

  const isUpByCrd = ({ metadata, spec }) =>
    pipe([
      tap(() => {
        logger.debug(`isUpByCrd ${spec.names.plural}`);
        assert(metadata);
        assert(spec);
      }),
      () => `/apis/${toApiVersion(spec)}/${spec.names.plural}`,
      (path) => urljoin(getServerUrl(kubeConfig()), path),
      tryCatch(
        pipe([
          (path) => axios().get(path),
          eq(get("statusText"), "OK"),
          tap((status) => {
            logger.error(`isUpByCrd ${spec.names.plural} status ${status}`);
          }),
        ]),
        (error, path) =>
          pipe([
            tap(() => {
              logger.error(`isUpByCrd ${path}, ${error}`);
            }),
            () => false,
          ])()
      ),
    ])();

  return { isUpByPod, isUpByCrd };
};
