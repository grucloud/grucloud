import { and, eq, first, last, pipe, some } from "riocuru";
import assert from "node:assert";
import Logger from "@grucloud/core/logger.js";
const logger = Logger({ prefix: "AzTag" });
import { tos } from "@grucloud/core/tos.js";
export const isOurMinion = ({ live, config }) => {
  //logger.info(`isOurMinion ? ${tos({ config, resource })}`);
  const { managedByKey, managedByValue } = config;
  assert(managedByKey);
  const { tags = {} } = live;

  const isGruLabel = and(eq(first, managedByKey), eq(last, managedByValue));
  const isMinion = pipe(tags, Object.entries, some(isGruLabel));

  logger.debug(`isOurMinion isMinion: ${isMinion}`);
  return isMinion;
};
