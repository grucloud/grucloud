import { createRequire } from "node:module";
import assert from "node:assert";
const pkg = createRequire(import.meta.url)("./package.json");
import { assign, callProp, get, includes, pipe, tap, when } from "riocuru";

const stage = "dev";

const replaceStage = pipe(
  tap((params) => {
    assert(true);
  }),
  when(
    includes(stage),
    pipe(
      callProp("replace", stage, "${config.stage}"),
      (result) => () => "`" + result + "`"
    )
  )
);

const config = () => ({
  projectName: pkg.name,
  location: "eastus",
  transformResourceName:
    ({ resource }) =>
    (name) =>
      pipe(
        tap((params) => {
          assert(resource);
          assert(name);
        }),
        () => name,
        when(
          includes(stage),
          pipe(
            callProp("replaceAll", stage, "${config.stage}"),
            tap((params) => {
              assert(true);
            }),
            (result) => "`" + result + "`"
          )
        )
      )(),
  transformResource:
    ({ resource }) =>
    (properties) =>
      pipe(
        tap((params) => {
          assert(resource);
          assert(properties);
        }),
        () => properties,
        assign({
          name: pipe(get("name"), replaceStage),
        })
      )(),
});

export { config as default, config as "module.exports" };
