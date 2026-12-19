import assert from "node:assert";
import Logger from "@grucloud/core/logger.js";
const logger = Logger({ prefix: "AzTag" });
import { tos } from "@grucloud/core/tos.js";
export const isOurMinion = ({ live, config }) => {
  //logger.info(`isOurMinion ? ${tos({ config, resource })}`);
  const { managedByKey, managedByValue } = config;
  assert(managedByKey);
  const { tags = {} } = live;

  const isGruLabel = (key, value) =>
    key === managedByKey && value === managedByValue;

  const isMinion = !!Object.keys(tags).some((key) =>
    isGruLabel(key, tags[key])
  );

  logger.debug(`isOurMinion isMinion: ${isMinion}`);
  return isMinion;
};
