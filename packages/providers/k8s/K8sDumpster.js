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
  ({ spec, config }) => {
    //TODOs
    //const getApiVersion = () =>
    //  get(`${configKey}.apiVersion`, apiVersion)(config);
    const apiVersion = pipe(
      config,
      get(`${configKey}.apiVersion`, apiVersionDefault)
    );

    const configDefault = ({ name, properties, dependencies }) =>
      pipe(
        properties,
        defaultsDeep({
          apiVersion,
          kind,
          metadata: {
            annotations: buildTagsObject({ name, config }),
          },
        })
      );

    const pathGet = ({ name, apiVersion = apiVersionDefault }) =>
      `${baseUrl({ apiVersion })}/${name}`;
    const pathList = ({ apiVersion = apiVersionDefault }) =>
      baseUrl({ apiVersion });
    const pathCreate = ({ apiVersion = apiVersionDefault }) =>
      baseUrl({ apiVersion });
    const pathUpdate = ({ name, apiVersion = apiVersionDefault }) =>
      `${baseUrl({ apiVersion })}/${name}`;
    const pathDelete = ({ name, apiVersion = apiVersionDefault }) =>
      `${baseUrl({ apiVersion })}/${name}`;

    return K8sClient({
      spec,
      config,
      pathGet,
      pathList,
      pathCreate,
      pathUpdate,
      pathDelete,
      configDefault,
      getNamespace,
      displayName: displayNameDefault,
      displayNameResource: displayNameResourceDefault,
      cannotBeDeleted,
      isInstanceUp,
      findDependencies,
    });
  };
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
  ({ spec, config }) => {
    const getApiVersion = () =>
      pipe(config, get(`${configKey}.apiVersion`, apiVersion));
    const configDefault = ({ name, properties, dependencies }) =>
      pipe(
        properties,
        defaultsDeep({
          apiVersion: getApiVersion(),
          kind,
          metadata: {
            annotations: buildTagsObject({ name, config }),
          },
        })
      );

    const pathGet = ({
      name,
      namespace = "default",
      apiVersion = getApiVersion(),
    }) => `${baseUrl({ namespace, apiVersion })}/${name}`;

    const pathCreate = ({
      namespace = "default",
      apiVersion = getApiVersion(),
    }) => baseUrl({ namespace, apiVersion });

    const pathUpdate = pathGet;
    const pathDelete = pathGet;

    return K8sClient({
      spec,
      config,
      pathGet,
      pathList: () => pathList({ apiVersion: getApiVersion() }),
      pathCreate,
      pathUpdate,
      pathDelete,
      configDefault,
      cannotBeDeleted,
      isInstanceUp,
      displayName: displayNameNamespace,
      displayNameResource: displayNameResourceNamespace,
      findDependencies,
    });
  };
