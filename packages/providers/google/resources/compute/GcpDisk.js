import assert from "node:assert";
import {
  assign,
  defaultsDeep,
  eq,
  find,
  get,
  pipe,
  some,
  tap,
  when,
} from "riocuru";

import GoogleClient from "../../GoogleClient.js";
import { GCP_COMPUTE_BASE_URL } from "./GcpComputeCommon.js";
import { buildLabel } from "../../GoogleCommon.js";

const configDefault =
  ({ config }) =>
  ({ name, properties }) =>
    pipe(
      () => properties,
      when(
        get("type"),
        assign({
          type: ({ type }) =>
            `projects/${config.projectId}/zones/${config.zone}/diskTypes/${type}`,
        })
      ),
      defaultsDeep({
        name,
        labels: buildLabel(config),
      })
    )();

const managedByOther =
  ({ lives, config }) =>
  (live) =>
    pipe(
      tap(() => {
        assert(lives);
        assert(live);
      }),
      lives.getByType({
        type: "Instance",
        group: "compute",
        providerName: config.providerName,
      }),
      some(
        pipe(
          get("live.disks"),
          find(eq(get("source"), live.selfLink)),
          get("boot")
        )
      )
    )();

// https://cloud.google.com/compute/docs/reference/rest/v1/disks
export const GcpDisk = pipe(
  tap(({ spec, config }) => {
    assert(spec);
    assert(config);
    assert(config.stage);
    assert(config.zone);
  }),
  ({ spec, config }) =>
    GoogleClient({
      spec,
      baseURL: GCP_COMPUTE_BASE_URL,
      url: `/projects/${config.projectId}/zones/${config.zone}/disks`,
      config,
      isInstanceUp: eq(get("status"), "READY"),
      configDefault: configDefault({ config }),
      managedByOther,
      cannotBeDeleted: managedByOther,
    })
);
