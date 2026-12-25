import { and, eq, first, get, last, pipe, some, tap } from "riocuru";
import assert from "node:assert";
import Logger from "@grucloud/core/logger.js";
const logger = Logger({ prefix: "AzTag" });
import { tos } from "@grucloud/core/tos.js";
const isGruLabel = ({ managedByKey, managedByValue }) =>
  and(eq(first, managedByKey), eq(last, managedByValue));

export const isOurMinion = ({ live, config }) =>
  pipe(
    tap(() => {
      //logger.info(`isOurMinion ? ${tos({ config, resource })}`);
      assert(config.managedByKey);
    }),
    () => live,
    get("tags", {}),
    Object.entries,
    some(isGruLabel(config)),
    tap((isMinion) => {
      logger.debug(`isOurMinion isMinion: ${isMinion}`);
    })
  )();
