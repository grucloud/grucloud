import assert from "node:assert";
import rubico from "rubico";
const { switchCase, eq, get, pipe, and } = rubico;
import rubicoX from "rubico/x/index.js";
const { find } = rubicoX;
import Logger from "@grucloud/core/logger.js";
const logger = Logger({ prefix: "AwsTagCheck" });
import { tos } from "@grucloud/core/tos.js";

export const CheckAwsTags = ({ config, tags, name }) => {
  const {
    nameKey,
    managedByKey,
    managedByValue,
    stageTagKey,
    stage,
    createdByProviderKey,
    providerName,
  } = config;
  assert(tags);
  return switchCase([
    and([
      eq(
        pipe([find(eq(get("Key"), managedByKey)), get("Value")]),
        managedByValue
      ),
      //eq(pipe([find(eq(get("Key"), nameKey)), get("Value")]), name),
      eq(pipe([find(eq(get("Key"), stageTagKey)), get("Value")]), stage),
      eq(
        pipe([find(eq(get("Key"), createdByProviderKey)), get("Value")]),
        providerName
      ),
    ]),
    () => true,
    () => {
      logger.error(
        `CheckAwsTags: missing tags for resource ${name}, tags: ${tos(tags)}`
      );
      return false;
    },
  ])(tags);
};
