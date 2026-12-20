import assert from "node:assert";
import { defaultsDeep, eq, get, pipe, tap } from "riocuru";
import GoogleClient from "../../GoogleClient.js";
import { GCP_COMPUTE_BASE_URL } from "./GcpComputeCommon.js";

const isDefault = () => eq(get("name"), "default");

const configDefault =
  ({ config }) =>
  ({ name, properties }) =>
    pipe(
      properties,
      defaultsDeep({
        name,
        description: config.managedByDescription,
      })
    );

// https://cloud.google.com/compute/docs/reference/rest/v1/networks
export const GcpNetwork = pipe(
  tap(({ spec, config }) => {
    assert(spec);
    assert(config);
  }),
  ({ spec, config }) =>
    GoogleClient({
      spec,
      baseURL: GCP_COMPUTE_BASE_URL,
      url: `/projects/${config.projectId}/global/networks`,
      config,
      configDefault: configDefault({ config }),
      isDefault,
      cannotBeDeleted: isDefault,
      managedByOther: isDefault,
    })
);
