import assert from "node:assert";
import rubico from "rubico";
const { eq, get, pipe, tap, map } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { getField } from "@grucloud/core/ProviderCommon.js";
import GoogleClient from "../../GoogleClient.js";
import {
  GCP_COMPUTE_BASE_URL,
  findDependenciesNetwork,
} from "./GcpComputeCommon.js";

import Logger from "@grucloud/core/logger.js";
const logger = Logger({ prefix: "GcpFirewall" });
import { tos } from "@grucloud/core/tos.js";

// https://cloud.google.com/compute/docs/reference/rest/v1/firewalls
export const GcpFirewall = ({ spec, config }) => {
  assert(spec);
  assert(config);
  const { providerName } = config;
  const { projectId, managedByDescription } = config;

  const findDependencies = ({ live, lives }) => [
    findDependenciesNetwork({ live, lives, providerName }),
  ];

  const configDefault = ({ name, properties, dependencies }) => {
    logger.debug(`configDefault ${tos({ properties, dependencies })}`);
    const { network } = dependencies;

    const config = defaultsDeep({
      name,
      description: managedByDescription,
      ...(network && { network: getField(network, "selfLink") }),
    })(properties);
    logger.debug(`configDefault ${tos({ config })}`);

    return config;
  };

  return GoogleClient({
    spec,
    baseURL: GCP_COMPUTE_BASE_URL,
    url: `/projects/${projectId}/global/firewalls`,
    config,
    configDefault,
    findDependencies,
    cannotBeDeleted: () => eq(get("name"), "default"),
  });
};
