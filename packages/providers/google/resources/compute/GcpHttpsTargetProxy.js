import assert from "node:assert";
import rubico from "rubico";
const { get, pipe, eq, map, tap } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, find } = rubicoX;
import GoogleClient from "../../GoogleClient.js";
import { GCP_COMPUTE_BASE_URL } from "./GcpComputeCommon.js";
import { getField } from "@grucloud/core/ProviderCommon.js";

// https://cloud.google.com/compute/docs/reference/rest/v1/targetHttpsProxies
export const GcpHttpsTargetProxy = ({ spec, config }) => {
  assert(spec);
  assert(config);

  const { projectId, managedByDescription, providerName } = config;

  const isInstanceUp = get("selfLink");

  const configDefault = ({ name, properties, dependencies }) => {
    const { urlMap, sslCertificate } = dependencies;
    assert(urlMap, "missing urlMap dependencies");
    assert(sslCertificate, "missing sslCertificate dependencies");

    return defaultsDeep({
      name,
      description: managedByDescription,
      urlMap: `projects/${projectId}/global/urlMaps/${urlMap.resource.name}`,
      sslCertificates: [getField(sslCertificate, "selfLink")],
    })(properties);
  };

  const findDependencies = ({ live, lives }) => [
    {
      type: "SslCertificate",
      group: "compute",
      ids: pipe([
        () => live,
        get("sslCertificates"),
        map((sslCertificateLink) =>
          pipe([
            lives.getByType({
              type: "SslCertificate",
              group: "compute",
              providerName,
            }),
            find(eq(get("live.selfLink"), sslCertificateLink)),
            get("id"),
          ])()
        ),
      ])(),
    },
    {
      type: "UrlMap",
      group: "compute",
      ids: [
        pipe([
          () => live,
          get("urlMap"),
          (urlMap) =>
            pipe([
              lives.getByType({
                type: "UrlMap",
                group: "compute",
                providerName,
              }),
              find(eq(get("live.selfLink"), urlMap)),
              get("id"),
            ])(),
        ])(),
      ],
    },
  ];

  return GoogleClient({
    spec,
    baseURL: GCP_COMPUTE_BASE_URL,
    url: `/projects/${projectId}/global/targetHttpsProxies`,
    config,
    isInstanceUp,
    configDefault,
    findDependencies,
  });
};
