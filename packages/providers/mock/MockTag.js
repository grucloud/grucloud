import { and, callProp, get, or, pipe, some, tap } from "riocuru";
import Logger from "@grucloud/core/logger.js";
import { tos } from "@grucloud/core/tos.js";
import { hasTag } from "@grucloud/core/TagName.js";

const logger = Logger({ prefix: "MockTag" });

const hasTagIn = ({ config }) =>
  and(Array.isArray, some(callProp("includes", config.tag)));

export const isOurMinion = ({ live, config }) =>
  pipe(
    live,
    or(
      pipe(get("name"), (name) => hasTag({ name, tag: config.tag })),
      pipe(get("description"), (description) =>
        hasTag({ name: description, tag: config.tag })
      ),
      pipe(get("tags.items"), hasTagIn({ config })),
      pipe(get("tags"), hasTagIn({ config }))
    ),
    tap((isOurs) => {
      logger.debug(`isOurMinion ${isOurs}: ${tos({ live })}`);
    })
  );
