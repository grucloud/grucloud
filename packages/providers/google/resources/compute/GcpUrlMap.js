import assert from "node:assert";
import { defaultsDeep, eq, find, get, pipe, tap } from "riocuru";

import GoogleClient from "../../GoogleClient.js";
import { GCP_COMPUTE_BASE_URL } from "./GcpComputeCommon.js";
import { getField } from "@grucloud/core/ProviderCommon.js";

const configDefault =
  ({ config }) =>
  ({ name, properties, dependencies: { service } }) =>
    pipe(
      properties,
      defaultsDeep({
        name,
        description: config.managedByDescription,
        defaultService: getField(service, "selfLink"),
      })
    );

const findDependencies =
  ({ config }) =>
  ({ live, lives }) =>
    [
      {
        type: "BackendBucket",
        group: "compute",
        ids: pipe(
          () => live,
          get("defaultService"),
          (defaultService) => [
            pipe(
              lives.getByType({
                type: "BackendBucket",
                group: "compute",
                providerName: config.providerName,
              }),
              find(eq(get("live.selfLink"), defaultService)),
              get("id")
            )(),
          ]
        )(),
      },
    ];

// https://cloud.google.com/compute/docs/reference/rest/v1/urlMaps
export const GcpUrlMap = pipe(
  tap(({ spec, config }) => {
    assert(spec);
    assert(config);
  }),
  ({ spec, config }) =>
    GoogleClient({
      spec,
      baseURL: GCP_COMPUTE_BASE_URL,
      url: `/projects/${config.projectId}/global/urlMaps`,
      config,
      configDefault: configDefault({ config }),
      findDependencies: findDependencies({ config }),
    })
);
