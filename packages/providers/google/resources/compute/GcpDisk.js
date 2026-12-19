import assert from "node:assert";
import rubico from "rubico";
const { get, eq, pipe, tap, any, assign } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, find, when } = rubicoX;

import GoogleClient from "../../GoogleClient.js";
import { GCP_COMPUTE_BASE_URL } from "./GcpComputeCommon.js";
import { buildLabel } from "../../GoogleCommon.js";

// https://cloud.google.com/compute/docs/reference/rest/v1/disks
export const GcpDisk = ({ spec, config }) => {
  assert(spec);
  assert(config);
  assert(config.stage);
  const { projectId, zone } = config;
  assert(zone);

  const configDefault = ({ name, properties }) =>
    pipe([
      () => properties,
      when(
        get("type"),
        assign({
          type: ({ type }) =>
            `projects/${projectId}/zones/${zone}/diskTypes/${type}`,
        })
      ),
      defaultsDeep({
        name,
        labels: buildLabel(config),
      }),
    ])();

  const isInstanceUp = eq(get("status"), "READY");

  const managedByOther =
    ({ lives, config }) =>
    (live) =>
      pipe([
        tap(() => {
          assert(lives);
          assert(live);
        }),
        lives.getByType({
          type: "Instance",
          group: "compute",
          providerName: config.providerName,
        }),
        any(
          pipe([
            get("live.disks"),
            find(eq(get("source"), live.selfLink)),
            get("boot"),
          ])
        ),
      ])();

  return GoogleClient({
    spec,
    baseURL: GCP_COMPUTE_BASE_URL,
    url: `/projects/${projectId}/zones/${zone}/disks`,
    config,
    isInstanceUp,
    configDefault,
    managedByOther,
    cannotBeDeleted: managedByOther,
  });
};
