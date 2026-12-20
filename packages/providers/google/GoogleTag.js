import assert from "node:assert";
import { and, eq, first, last, pipe, some, switchCase } from "riocuru";
import Logger from "@grucloud/core/logger.js";
const logger = Logger({ prefix: "GoogleTag" });
import { tos } from "@grucloud/core/tos.js";
import { hasTag } from "@grucloud/core/TagName.js";

export const isOurMinion = ({ live, config }) => {
  //logger.info(`isOurMinion ? ${tos({ config, resource })}`);
  const { managedByKey, managedByValue, managedByDescription } = config;
  assert(managedByKey);
  const { labels = {}, description } = live;

  const isGruLabel = and(eq(first, managedByKey), eq(last, managedByValue));

  const isMinion = switchCase(
    () => hasTag(description, managedByDescription),
    true,
    () => pipe(labels, Object.entries, some(isGruLabel)),
    true,
    false
  )();

  logger.debug(`isOurMinion: ${isMinion}`);
  return isMinion;
};
