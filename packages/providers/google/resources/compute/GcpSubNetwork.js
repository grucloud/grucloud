import assert from "node:assert";
import rubico from "rubico";
const { eq, get, pipe, tap, map } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, pluck, find } = rubicoX;
import { getField } from "@grucloud/core/ProviderCommon.js";
import GoogleClient from "../../GoogleClient.js";
import {
  GCP_COMPUTE_BASE_URL,
  findDependenciesNetwork,
} from "./GcpComputeCommon.js";

import Logger from "@grucloud/core/logger.js";
const logger = Logger({ prefix: "GcpSubNetwork" });
import { tos } from "@grucloud/core/tos.js";

// https://cloud.google.com/compute/docs/reference/rest/v1/subnetworks
export const GcpSubNetwork = ({ spec, config }) => {
  assert(spec);
  assert(config);
  const { providerName } = config;

  const isDefault = () => eq(get("name"), "default");
  const cannotBeDeleted = isDefault;
  const managedByOther = isDefault;

  const { projectId, region, managedByDescription } = config;
  assert(region);

  const findDependencies = ({ live, lives }) => [
    findDependenciesNetwork({ live, lives, providerName }),
  ];

  const configDefault = ({ name, properties, dependencies }) => {
    logger.debug(`configDefault ${tos({ properties, dependencies })}`);
    const { network } = dependencies;
    assert(network, `SubNetwork '${name}' is missing the 'network' dependency`);

    const config = defaultsDeep({
      name,
      description: managedByDescription,
      network: getField(network, "selfLink"),
    })(properties);
    logger.debug(`configDefault ${tos({ config })}`);
    return config;
  };

  return GoogleClient({
    spec,
    baseURL: GCP_COMPUTE_BASE_URL,
    url: `/projects/${projectId}/regions/${region}/subnetworks`,
    config,
    configDefault,
    isDefault,
    cannotBeDeleted,
    managedByOther,
    findDependencies,
  });
};
