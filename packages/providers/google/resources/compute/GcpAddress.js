import assert from "node:assert";
import { defaultsDeep, get, pipe, tap } from "riocuru";

import GoogleClient from "../../GoogleClient.js";
import { GCP_COMPUTE_BASE_URL } from "./GcpComputeCommon.js";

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

// https://cloud.google.com/compute/docs/reference/rest/v1/addresses
export const GcpAddress = pipe(
  tap(({ spec, config }) => {
    assert(spec);
    assert(config);
    assert(config.stage);
  }),
  ({ spec, config }) =>
    GoogleClient({
      spec,
      baseURL: GCP_COMPUTE_BASE_URL,
      url: `/projects/${config.projectId}/regions/${config.region}/addresses/`,
      config,
      isInstanceUp: get("address"),
      configDefault: configDefault({ config }),
    })
);
