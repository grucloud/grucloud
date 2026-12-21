import assert from "node:assert";
import { pipe, tap } from "riocuru";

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
    () => ({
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
    generatorMain
    // () =>
    //   downloadAssets({
    //     writersSpec,
    //     commandOptions,
    //     programOptions,
    //   }),
  )();
