import assert from "node:assert";
import { assign, get, map, omit, pipe, set, tap } from "riocuru";
import { omitIfEmpty } from "@grucloud/core/Common.js";
import { compareGoogle } from "../../GoogleCommon.js";

import { GcpRunService } from "./GcpRunService.js";
import { GcpRunServiceIamMember } from "./GcpRunServiceIamMember.js";

const GROUP = "run";

export default () =>
  pipe(
    () => [
      {
        type: "Service",
        Client: GcpRunService,
        inferName: () =>
          pipe(
            get("metadata.name"),
            tap((name) => {
              assert(name);
            })
          ),
        filterLive: () =>
          pipe(
            omit(["metadata.uid"]),
            omit(["metadata.namespace"]),
            omit(["metadata.selfLink"]),
            omit(["metadata.resourceVersion"]),
            omit(["metadata.creationTimestamp"]),
            omit(["metadata.deletionTimestamp"]),
            omit(["metadata.generation"]),
            omit(["metadata.annotations"]),
            omit([["metadata", "labels", "cloud.googleapis.com/location"]]),
            omit([
              [
                "spec",
                "template",
                "metadata",
                "annotations",
                "run.googleapis.com/client-name",
              ],
            ]),
            omit([
              [
                "spec",
                "template",
                "metadata",
                "annotations",
                "run.googleapis.com/execution-environment",
              ],
            ]),

            omit(["status"]),
            omitIfEmpty(["metadata.labels"])
            // set(
            //   "spec.template.spec.serviceAccountName",
            //   () => () =>
            //     "`${config.projectNumber()}-compute@developer.gserviceaccount.com`"
            // ),
          ),
        compare: compareGoogle({
          filterLive: () =>
            pipe(
              () => [
                "metadata.annotations",
                "policy.etag",
                "status",
                ["metadata", "labels", "cloud.googleapis.com/location"],
              ],
              omit
            ),
        }),
      },
      {
        type: "ServiceIamMember",
        Client: GcpRunServiceIamMember,
        dependencies: {
          service: { type: "Service", group: "run", parent: true },
        },
        inferName:
          ({ dependenciesSpec: { service } }) =>
          ({ location }) =>
            pipe(
              tap(() => {
                assert(service);
                assert(location);
              }),
              () => `${service}::${location}`
            )(),
        filterLive: () =>
          pipe(
            omit(["policy.etag", "service"]),
            set("location", () => () => "config.region")
          ),
        compare: compareGoogle({
          filterLive: () => pipe(() => ["policy.etag"], omit),
        }),
      },
    ],
    map(assign({ group: () => GROUP }))
  )();
