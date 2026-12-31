import assert from "node:assert";
import {
  defaultsDeep,
  eq,
  evolve,
  get,
  map,
  pick,
  pipe,
  set,
  tap,
  when,
} from "riocuru";

export const fnSpecs = ({ config }) =>
  pipe(
    () => [
      {
        type: "WebAppHostNameBinding",
        ignoreResource: () => () => true,
        cannotBeDeleted: () => () => true,
      },
      {
        type: "AppServicePlan",
        omitPropertiesDiff: ["properties.reserved"],
        filterLive: ({ pickPropertiesCreate }) =>
          pipe(
            evolve({
              //reserved is not returned correctly so set it manually for linux.
              properties: when(eq(get("kind"), "linux"), set("reserved", true)),
            }),
            pick(["name", ...pickPropertiesCreate])
          ),
      },
    ],
    map(defaultsDeep({ group: "Web" }))
  )();
