import assert from "node:assert";
import rubico from "rubico";
const { switchCase } = rubico;
import Logger from "@grucloud/core/logger.js";
const logger = Logger({ prefix: "GoogleTag" });
import { tos } from "@grucloud/core/tos.js";
import { hasTag } from "@grucloud/core/TagName.js";

export const isOurMinion = ({ live, config }) => {
  //logger.info(`isOurMinion ? ${tos({ config, resource })}`);
  const { managedByKey, managedByValue, managedByDescription } = config;
  assert(managedByKey);
  const { labels = {}, description } = live;

  const isGruLabel = (key, value) =>
    key === managedByKey && value === managedByValue;

  const isMinion = switchCase([
    () => hasTag(description, managedByDescription),
    () => true,
    () => Object.keys(labels).some((key) => isGruLabel(key, labels[key])),
    () => true,
    () => false,
  ])();

  logger.debug(`isOurMinion: ${isMinion}`);
  return isMinion;
};
