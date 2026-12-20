import assert from "node:assert";
import { defaultsDeep, eq, find, get, pipe, tap } from "riocuru";
import GoogleClient from "../../GoogleClient.js";
import { GCP_COMPUTE_BASE_URL } from "./GcpComputeCommon.js";
import { getField } from "@grucloud/core/ProviderCommon.js";

const configDefault =
  ({ config }) =>
  ({ name, properties, dependencies: { httpsTargetProxy } }) =>
    pipe(
      properties,
      defaultsDeep({
        name,
        description: config.managedByDescription,
        target: getField(httpsTargetProxy, "selfLink"),
        portRange: "443",
      })
    );

const findDependencies =
  ({ config }) =>
  ({ live, lives }) =>
    [
      {
        type: "HttpsTargetProxy",
        group: "compute",
        ids: pipe(
          () => live,
          get("target"),
          (target) => [
            pipe(
              lives.getByType({
                type: "HttpsTargetProxy",
                group: "compute",
                providerName: config.providerName,
              }),
              find(eq(get("live.selfLink"), target)),
              get("id")
            )(),
          ]
        )(),
      },
    ];

// https://cloud.google.com/compute/docs/reference/rest/v1/globalForwardingRules
export const GcpGlobalForwardingRule = pipe(
  tap(({ spec, config }) => {
    assert(spec);
    assert(config);
  }),
  ({ spec, config }) =>
    GoogleClient({
      spec,
      baseURL: GCP_COMPUTE_BASE_URL,
      url: `/projects/${config.projectId}/global/forwardingRules`,
      config,
      configDefault: configDefault({ config }),
      isInstanceUp: get("IPAddress"),
      findDependencies: findDependencies({ config }),
    })
);
