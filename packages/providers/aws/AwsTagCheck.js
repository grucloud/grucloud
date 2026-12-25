import assert from "node:assert";
import { and, eq, find, get, pipe, switchCase, tap } from "riocuru";
import Logger from "@grucloud/core/logger.js";
const logger = Logger({ prefix: "AwsTagCheck" });
import { tos } from "@grucloud/core/tos.js";

export const CheckAwsTags = ({
  config: {
    managedByKey,
    managedByValue,
    stageTagKey,
    stage,
    createdByProviderKey,
    providerName,
  },
  tags,
  name,
}) =>
  pipe(
    tap(() => {
      assert(tags);
    }),
    () => tags,
    switchCase(
      and(
        eq(
          pipe(find(eq(get("Key"), managedByKey)), get("Value")),
          managedByValue
        ),
        //eq(pipe([find(eq(get("Key"), nameKey)), get("Value")]), name),
        eq(pipe(find(eq(get("Key"), stageTagKey)), get("Value")), stage),
        eq(
          pipe(find(eq(get("Key"), createdByProviderKey)), get("Value")),
          providerName
        )
      ),
      true,
      pipe(
        tap(() => {
          logger.error(
            `CheckAwsTags: missing tags for resource ${name}, tags: ${tos(
              tags
            )}`
          );
        }),
        () => false
      )
    )
  )();
