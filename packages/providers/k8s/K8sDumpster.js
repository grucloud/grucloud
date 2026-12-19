import rubico from "rubico";
const { get, not } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, isEmpty } = rubicoX;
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
    const apiVersion = get(
      `${configKey}.apiVersion`,
      apiVersionDefault
    )(config);

    const configDefault = async ({ name, properties, dependencies }) =>
      defaultsDeep({
        apiVersion,
        kind,
        metadata: {
          annotations: buildTagsObject({ name, config }),
        },
      })(properties);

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
      get(`${configKey}.apiVersion`, apiVersion)(config);
    const configDefault = async ({ name, properties, dependencies }) =>
      defaultsDeep({
        apiVersion: getApiVersion(),
        kind,
        metadata: {
          annotations: buildTagsObject({ name, config }),
        },
      })(properties);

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
