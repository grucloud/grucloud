import { defaultsDeep, get, isEmpty, not, pipe } from "riocuru";
import K8sClient from "./K8sClient.js";
import { buildTagsObject } from "@grucloud/core/Common.js";
import {
  displayNameDefault,
  displayNameNamespace,
  displayNameResourceDefault,
  displayNameResourceNamespace,
  getNamespace,
} from "./K8sCommon.js";

export const createResourceNamespaceless =
  ({
    baseUrl,
    configKey,
    apiVersion: apiVersionDefault,
    kind,
    cannotBeDeleted,
    isInstanceUp,
    findDependencies,
  }) =>
  ({ spec, config }) =>
    pipe(
      () => ({
        apiVersion: pipe(
          config,
          get(`${configKey}.apiVersion`, apiVersionDefault)
        ),
        pathGet: ({ name, apiVersion = apiVersionDefault }) =>
          `${baseUrl({ apiVersion })}/${name}`,
        pathList: ({ apiVersion = apiVersionDefault }) =>
          baseUrl({ apiVersion }),
        pathCreate: ({ apiVersion = apiVersionDefault }) =>
          baseUrl({ apiVersion }),
        pathUpdate: ({ name, apiVersion = apiVersionDefault }) =>
          `${baseUrl({ apiVersion })}/${name}`,
        pathDelete: ({ name, apiVersion = apiVersionDefault }) =>
          `${baseUrl({ apiVersion })}/${name}`,
      }),
      ({ apiVersion, pathGet, pathList, pathCreate, pathUpdate, pathDelete }) =>
        K8sClient({
          spec,
          config,
          pathGet,
          pathList,
          pathCreate,
          pathUpdate,
          pathDelete,
          configDefault: ({ name, properties }) =>
            pipe(
              properties,
              defaultsDeep({
                apiVersion,
                kind,
                metadata: {
                  annotations: buildTagsObject({ name, config }),
                },
              })
            ),
          getNamespace,
          displayName: displayNameDefault,
          displayNameResource: displayNameResourceDefault,
          cannotBeDeleted,
          isInstanceUp,
          findDependencies,
        })
    )();
export const createResourceNamespace =
  ({
    baseUrl,
    pathList,
    configKey,
    apiVersion,
    kind,
    cannotBeDeleted,
    isInstanceUp,
    findDependencies,
  }) =>
  ({ spec, config }) =>
    pipe(
      () => ({
        getApiVersion: () =>
          pipe(config, get(`${configKey}.apiVersion`, apiVersion)),
      }),
      ({ getApiVersion }) => ({
        getApiVersion,
        pathGet: ({
          name,
          namespace = "default",
          apiVersion = getApiVersion(),
        }) => `${baseUrl({ namespace, apiVersion })}/${name}`,
        pathCreate: ({
          namespace = "default",
          apiVersion = getApiVersion(),
        }) => baseUrl({ namespace, apiVersion }),
      }),
      ({ getApiVersion, pathGet, pathCreate }) =>
        K8sClient({
          spec,
          config,
          pathGet,
          pathList: () => pathList({ apiVersion: getApiVersion() }),
          pathCreate,
          pathUpdate: pathGet,
          pathDelete: pathGet,
          configDefault: ({ name, properties }) =>
            pipe(
              properties,
              defaultsDeep({
                apiVersion: getApiVersion(),
                kind,
                metadata: {
                  annotations: buildTagsObject({ name, config }),
                },
              })
            ),
          cannotBeDeleted,
          isInstanceUp,
          displayName: displayNameNamespace,
          displayNameResource: displayNameResourceNamespace,
          findDependencies,
        })
    )();
