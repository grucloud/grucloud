import assert from "node:assert";
import rubico from "rubico";
const { get, pipe, eq, map, tap } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, find } = rubicoX;
import GoogleClient from "../../GoogleClient.js";
import { GCP_COMPUTE_BASE_URL } from "./GcpComputeCommon.js";
import { getField } from "@grucloud/core/ProviderCommon.js";

// https://cloud.google.com/compute/docs/reference/rest/v1/globalForwardingRules
export const GcpGlobalForwardingRule = ({ spec, config }) => {
  assert(spec);
  assert(config);

  const { projectId, managedByDescription, providerName } = config;

  const configDefault = ({ name, properties, dependencies }) => {
    const { httpsTargetProxy } = dependencies;
    return defaultsDeep({
      name,
      description: managedByDescription,
      target: getField(httpsTargetProxy, "selfLink"),
      portRange: "443",
    })(properties);
  };

  const isInstanceUp = get("IPAddress");

  const findDependencies = ({ live, lives }) => [
    {
      type: "HttpsTargetProxy",
      group: "compute",
      ids: pipe([
        () => live,
        get("target"),
        (target) => [
          pipe([
            lives.getByType({
              type: "HttpsTargetProxy",
              group: "compute",
              providerName,
            }),
            find(eq(get("live.selfLink"), target)),
            get("id"),
          ])(),
        ],
      ])(),
    },
  ];
  return GoogleClient({
    spec,
    baseURL: GCP_COMPUTE_BASE_URL,
    url: `/projects/${projectId}/global/forwardingRules`,
    config,
    configDefault,
    isInstanceUp,
    findDependencies,
  });
};
