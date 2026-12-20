import assert from "node:assert";
import { defaultsDeep, eq, get, pipe } from "riocuru";
import GoogleClient from "../../GoogleClient.js";
import { GCP_COMPUTE_BASE_URL } from "./GcpComputeCommon.js";

// https://cloud.google.com/compute/docs/reference/rest/v1/networks
export const GcpNetwork = ({ spec, config }) => {
  assert(spec);
  assert(config);

  const { projectId, managedByDescription } = config;
  const isDefault = () => eq(get("name"), "default");
  const cannotBeDeleted = isDefault;
  const managedByOther = isDefault;

  const configDefault = ({ name, properties }) =>
    pipe(
      properties,
      defaultsDeep({
        name,
        description: managedByDescription,
      })
    );

  return GoogleClient({
    spec,
    baseURL: GCP_COMPUTE_BASE_URL,
    url: `/projects/${projectId}/global/networks`,
    config,
    configDefault,
    isDefault,
    cannotBeDeleted,
    managedByOther,
  });
};
