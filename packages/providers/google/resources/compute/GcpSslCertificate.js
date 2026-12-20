import assert from "node:assert";
import { defaultsDeep, get, pipe } from "riocuru";
import GoogleClient from "../../GoogleClient.js";
import { GCP_COMPUTE_BASE_URL } from "./GcpComputeCommon.js";

// https://cloud.google.com/compute/docs/reference/rest/v1/sslCertificates
export const GcpSslCertificate = ({ spec, config }) => {
  assert(spec);
  assert(config);

  const { projectId, managedByDescription } = config;

  const isInstanceUp = get("selfLink");

  const configDefault = ({ name, properties }) =>
    pipe(
      properties,
      defaultsDeep({
        name,
        description: managedByDescription,
        type: "MANAGED",
      })
    );

  return GoogleClient({
    spec,
    baseURL: GCP_COMPUTE_BASE_URL,
    url: `/projects/${projectId}/global/sslCertificates`,
    config,
    configDefault,
    isInstanceUp,
  });
};
