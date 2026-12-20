import assert from "node:assert";
import { get, pipe, tap } from "riocuru";

import GoogleClient from "../../GoogleClient.js";

const findName = () => get("metadata.name");

// https://cloud.google.com/run/docs/reference/rest/v1/namespaces.services
export const GcpRunService = pipe(
  tap(({ spec, config }) => {
    assert(spec);
    assert(config);
    assert(config.stage);
  }),
  ({ spec, config }) =>
    GoogleClient({
      spec,
      baseURL: `https://${config.region}-run.googleapis.com`,
      url: `apis/serving.knative.dev/v1/namespaces/${config.projectId}/services`,
      verbUpdate: "PUT",
      findTargetId: findName,
      config,
      findName,
      findId: findName,
      isInstanceUp: get("status.url"),
      configDefault: get("properties", {}),
    })
);
