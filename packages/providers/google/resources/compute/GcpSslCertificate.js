import assert from "node:assert";
import rubico from "rubico";
const { get } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import GoogleClient from "../../GoogleClient.js";
import { GCP_COMPUTE_BASE_URL } from "./GcpComputeCommon.js";

// https://cloud.google.com/compute/docs/reference/rest/v1/sslCertificates
export const GcpSslCertificate = ({ spec, config }) => {
  assert(spec);
  assert(config);

  const { projectId, managedByDescription } = config;

  const isInstanceUp = get("selfLink");

  const configDefault = ({ name, properties }) =>
    defaultsDeep({
      name,
      description: managedByDescription,
      type: "MANAGED",
    })(properties);

  return GoogleClient({
    spec,
    baseURL: GCP_COMPUTE_BASE_URL,
    url: `/projects/${projectId}/global/sslCertificates`,
    config,
    configDefault,
    isInstanceUp,
  });
};
