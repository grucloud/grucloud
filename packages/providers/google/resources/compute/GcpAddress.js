import assert from "node:assert";
import rubico from "rubico";
const { get, pipe, eq, map, tap } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, find } = rubicoX;

import GoogleClient from "../../GoogleClient.js";
import { GCP_COMPUTE_BASE_URL } from "./GcpComputeCommon.js";

// https://cloud.google.com/compute/docs/reference/rest/v1/addresses
export const GcpAddress = ({ spec, config }) => {
  assert(spec);
  assert(config);
  assert(config.stage);
  const { projectId, region, managedByDescription, providerName } = config;

  const configDefault = ({ name, properties }) =>
    defaultsDeep({
      name,
      description: managedByDescription,
    })(properties);

  const isInstanceUp = get("address");

  return GoogleClient({
    spec,
    baseURL: GCP_COMPUTE_BASE_URL,
    url: `/projects/${projectId}/regions/${region}/addresses/`,
    config,
    isInstanceUp,
    configDefault,
  });
};
