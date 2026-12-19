import assert from "node:assert";
import rubico from "rubico";
const { pipe, get, tap, eq, or } = rubico;
import rubicoX from "rubico/x/index.js";
const { find, first, isEmpty } = rubicoX;

import Logger from "@grucloud/core/logger.js";
const logger = Logger({
  prefix: "K8sPersistentVolumeClaim",
});
import { tos } from "@grucloud/core/tos.js";
import { isOurMinionObject } from "@grucloud/core/Common.js";

// https://kubernetes.io/docs/reference/generated/kubernetes-api/v1.20/#persistentvolumeclaim-v1-core

export const isOurMinionPersistentVolumeClaim = ({ live, lives, config }) =>
  or([
    () => isOurMinionObject({ tags: live.metadata.annotations, config }),
    pipe([
      () => get("spec.volumeName")(live),
      (volumeName) =>
        pipe([
          lives.getByType({
            type: "PersistentVolume",
            providerName: config.providerName,
          }),
          find(eq(get("name"), volumeName)),
          get("managedByUs"),
          tap((managedByUs) => {
            logger.info(
              `isOurMinionPersistentVolumeClaim ${live.metadata.name}, volumeName: ${volumeName}: ${managedByUs}`
            );
          }),
        ])(),
    ]),
  ])();
