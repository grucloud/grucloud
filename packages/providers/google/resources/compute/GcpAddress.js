import assert from "node:assert";
import { defaultsDeep, eq, find, get, map, pipe } from "riocuru";

import GoogleClient from "../../GoogleClient.js";
import { GCP_COMPUTE_BASE_URL } from "./GcpComputeCommon.js";

// https://cloud.google.com/compute/docs/reference/rest/v1/addresses
export const GcpAddress = ({ spec, config }) => {
  assert(spec);
  assert(config);
  assert(config.stage);
  const { projectId, region, managedByDescription, providerName } = config;

  const configDefault = ({ name, properties }) =>
    pipe(
      properties,
      defaultsDeep({
        name,
        description: managedByDescription,
      })
    );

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
