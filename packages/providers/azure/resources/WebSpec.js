import assert from "node:assert";
import {
  assign,
  defaultsDeep,
  eq,
  get,
  map,
  pick,
  pipe,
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
            assign({
              //reserved is not returned correctly so set it manually for linux.
              properties: pipe(
                get("properties"),
                when(eq(get("kind"), "linux"), assign({ reserved: () => true }))
              ),
            }),
            pick(["name", ...pickPropertiesCreate])
          ),
      },
    ],
    map(defaultsDeep({ group: "Web" }))
  )();
