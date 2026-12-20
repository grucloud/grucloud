import assert from "node:assert";
import { defaultsDeep, eq, find, get, map, pipe } from "riocuru";
import GoogleClient from "../../GoogleClient.js";
import { GCP_COMPUTE_BASE_URL } from "./GcpComputeCommon.js";

// https://cloud.google.com/compute/docs/reference/rest/v1/backendBuckets/insert
export const GcpBackendBucket = ({ spec, config }) => {
  assert(spec);
  assert(config);

  const { projectId, managedByDescription, providerName } = config;

  const isInstanceUp = get("selfLink");

  const configDefault = ({ name, properties }) =>
    pipe(
      properties,
      defaultsDeep({
        name,
        description: managedByDescription,
      })
    );

  const findDependencies = ({ live, lives }) => [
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
              providerName,
            }),
            find(eq(get("live.name"), bucketName)),
            get("id")
          )(),
        ]
      )(),
    },
  ];

  return GoogleClient({
    spec,
    baseURL: GCP_COMPUTE_BASE_URL,
    url: `/projects/${projectId}/global/backendBuckets`,
    config,
    configDefault,
    isInstanceUp,
    findDependencies,
  });
};
