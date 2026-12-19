import assert from "node:assert";
import { defaultsDeep, eq, get, map, pipe, tap } from "riocuru";

import GoogleClient from "../../GoogleClient.js";

// https://cloud.google.com/run/docs/reference/rest/v1/namespaces.services
export const GcpRunService = ({ spec, config }) => {
  assert(spec);
  assert(config);
  assert(config.stage);
  const { projectId, region } = config;

  const findName = () => get("metadata.name");
  const findId = findName;
  const findTargetId = () => get("metadata.name");

  const configDefault = ({ name, properties }) => defaultsDeep({})(properties);

  const isInstanceUp = get("status.url");

  return GoogleClient({
    spec,
    baseURL: `https://${region}-run.googleapis.com`,
    url: `apis/serving.knative.dev/v1/namespaces/${projectId}/services`,
    verbUpdate: "PUT",
    findTargetId,
    config,
    findName,
    findId,
    isInstanceUp,
    configDefault,
  });
};
