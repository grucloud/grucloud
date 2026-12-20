import assert from "node:assert";
import { defaultsDeep, eq, find, get, pipe, tap } from "riocuru";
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

const findDependencies =
  ({ config }) =>
  ({ live, lives }) =>
    [
      {
        type: "Bucket",
        group: "storage",
        ids: pipe(
          () => live,
          get("bucketName"),
          (bucketName) => [
            pipe(
              lives.getByType({
                type: "Bucket",
                group: "storage",
                providerName: config.providerName,
              }),
              find(eq(get("live.name"), bucketName)),
              get("id")
            )(),
          ]
        )(),
      },
    ];

// https://cloud.google.com/compute/docs/reference/rest/v1/backendBuckets/insert
export const GcpBackendBucket = pipe(
  tap(({ spec, config }) => {
    assert(spec);
    assert(config);
  }),
  ({ spec, config }) =>
    GoogleClient({
      spec,
      baseURL: GCP_COMPUTE_BASE_URL,
      url: `/projects/${config.projectId}/global/backendBuckets`,
      config,
      configDefault: configDefault({ config }),
      isInstanceUp: get("selfLink"),
      findDependencies: findDependencies({ config }),
    })
);
