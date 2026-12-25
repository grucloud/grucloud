import assert from "node:assert";
import { all, pipe, tap } from "riocuru";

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
  pipe(
    tap(() => {
      assert(specs);
      assert(providerName);
    }),
    all({
      name: "gcp2gc",
      providers,
      providerName,
      providerConfig: () => providerConfig,
      providerType: "google",
      specs,
      commandOptions,
      programOptions,
      configTpl: () => configTpl,
      filterModel: pipe(() => ({ field: "labels" }), filterModel),
    }),
    generatorMain
    // () =>
    //   downloadAssets({
    //     writersSpec,
    //     commandOptions,
    //     programOptions,
    //   }),
  )();
