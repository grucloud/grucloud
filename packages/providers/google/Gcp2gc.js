import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { generatorMain, filterModel } from "@grucloud/core/generatorUtils.js";

import { configTpl } from "./configTpl.js";

export const generateCode = ({
  specs,
  providers,
  providerName,
  providerConfig,
  commandOptions,
  programOptions,
}) =>
  pipe([
    tap(() => {
      assert(specs);
      assert(providerName);
    }),
    () =>
      generatorMain({
        name: "gcp2gc",
        providers,
        providerName,
        providerConfig,
        providerType: "google",
        specs,
        commandOptions,
        programOptions,
        configTpl,
        filterModel: filterModel({ field: "labels" }),
      }),
    // () =>
    //   downloadAssets({
    //     writersSpec,
    //     commandOptions,
    //     programOptions,
    //   }),
  ])();
