import assert from "node:assert";
import {
  and,
  eq,
  first,
  get,
  last,
  pipe,
  some,
  switchCase,
  tap,
} from "riocuru";
import Logger from "@grucloud/core/logger.js";
const logger = Logger({ prefix: "GoogleTag" });
import { tos } from "@grucloud/core/tos.js";
import { hasTag } from "@grucloud/core/TagName.js";

const isGruLabel = ({ managedByKey, managedByValue }) =>
  and(eq(first, managedByKey), eq(last, managedByValue));

export const isOurMinion = ({ live, config }) =>
  pipe(
    tap(() => {
      //logger.info(`isOurMinion ? ${tos({ config, resource })}`);
      assert(config.managedByKey);
    }),
    switchCase(
      () =>
        hasTag({ name: live.description, tag: config.managedByDescription }),
      true,
      () =>
        pipe(live, get("labels", {}), Object.entries, some(isGruLabel(config))),
      true,
      false
    ),
    tap((isMinion) => {
      logger.debug(`isOurMinion: ${isMinion}`);
    })
  )();
