import assert from "node:assert";
import rubico from "rubico";
const { eq, get } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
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
    defaultsDeep({
      name,
      description: managedByDescription,
    })(properties);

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
