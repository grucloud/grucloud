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
          pipe(() => ({ apiVersion }), baseUrl)(),
        pathCreate: ({ apiVersion = apiVersionDefault }) =>
          pipe(() => ({ apiVersion }), baseUrl)(),
        pathUpdate: ({ name, apiVersion = apiVersionDefault }) =>
          `${baseUrl({ apiVersion })}/${name}`,
        pathDelete: ({ name, apiVersion = apiVersionDefault }) =>
          `${baseUrl({ apiVersion })}/${name}`,
      }),
      ({ apiVersion, pathGet, pathList, pathCreate, pathUpdate, pathDelete }) =>
        pipe(
          () => ({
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
          }),
          K8sClient
        )()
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
        }) => pipe(() => ({ namespace, apiVersion }), baseUrl)(),
      }),
      ({ getApiVersion, pathGet, pathCreate }) =>
        pipe(
          () => ({
            spec,
            config,
            pathGet,
            pathList: () =>
              pipe(() => ({ apiVersion: getApiVersion() }), pathList)(),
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
        }),
        K8sClient
      )()
    )();
