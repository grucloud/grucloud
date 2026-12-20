import assert from "node:assert";
import { defaultsDeep, eq, find, get, map, pipe, tap } from "riocuru";
import GoogleClient from "../../GoogleClient.js";
import { GCP_COMPUTE_BASE_URL } from "./GcpComputeCommon.js";
import { getField } from "@grucloud/core/ProviderCommon.js";

const configDefault = ({ config }) =>
  pipe(
    tap(({ dependencies: { urlMap, sslCertificate } }) => {
      assert(urlMap, "missing urlMap dependencies");
      assert(sslCertificate, "missing sslCertificate dependencies");
    }),
    ({ name, properties, dependencies: { urlMap, sslCertificate } }) =>
      pipe(
        properties,
        defaultsDeep({
          name,
          description: config.managedByDescription,
          urlMap: `projects/${config.projectId}/global/urlMaps/${urlMap.resource.name}`,
          sslCertificates: [getField(sslCertificate, "selfLink")],
        })
      )
  );

const findDependencies =
  ({ config }) =>
  ({ live, lives }) =>
    [
      {
        type: "SslCertificate",
        group: "compute",
        ids: pipe(
          () => live,
          get("sslCertificates"),
          map((sslCertificateLink) =>
            pipe(
              lives.getByType({
                type: "SslCertificate",
                group: "compute",
                providerName: config.providerName,
              }),
              find(eq(get("live.selfLink"), sslCertificateLink)),
              get("id")
            )()
          )
        )(),
      },
      {
        type: "UrlMap",
        group: "compute",
        ids: [
          pipe(
            () => live,
            get("urlMap"),
            (urlMap) =>
              pipe(
                lives.getByType({
                  type: "UrlMap",
                  group: "compute",
                  providerName: config.providerName,
                }),
                find(eq(get("live.selfLink"), urlMap)),
                get("id")
              )()
          )(),
        ],
      },
    ];

// https://cloud.google.com/compute/docs/reference/rest/v1/targetHttpsProxies
export const GcpHttpsTargetProxy = pipe(
  tap(({ spec, config }) => {
    assert(spec);
    assert(config);
  }),
  ({ spec, config }) =>
    GoogleClient({
      spec,
      baseURL: GCP_COMPUTE_BASE_URL,
      url: `/projects/${config.projectId}/global/targetHttpsProxies`,
      config,
      isInstanceUp: get("selfLink"),
      configDefault: configDefault({ config }),
      findDependencies: findDependencies({ config }),
    })
);
