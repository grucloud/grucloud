import assert from "node:assert";
import { defaultsDeep, eq, find, get, map, pipe } from "riocuru";

import GoogleClient from "../../GoogleClient.js";
import { GCP_COMPUTE_BASE_URL } from "./GcpComputeCommon.js";
import { getField } from "@grucloud/core/ProviderCommon.js";

// https://cloud.google.com/compute/docs/reference/rest/v1/urlMaps
export const GcpUrlMap = ({ spec, config }) => {
  assert(spec);
  assert(config);

  const { projectId, managedByDescription, providerName } = config;

  const configDefault = ({ name, properties, dependencies }) => {
    const { service } = dependencies;
    return pipe(
      properties,
      defaultsDeep({
        name,
        description: managedByDescription,
        defaultService: getField(service, "selfLink"),
      })
    );
  };

  const findDependencies = ({ live, lives }) => [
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
              providerName,
            }),
            find(eq(get("live.selfLink"), defaultService)),
            get("id")
          )(),
        ]
      )(),
    },
  ];
  return GoogleClient({
    spec,
    baseURL: GCP_COMPUTE_BASE_URL,
    url: `/projects/${projectId}/global/urlMaps`,
    config,
    configDefault,
    findDependencies,
  });
};
