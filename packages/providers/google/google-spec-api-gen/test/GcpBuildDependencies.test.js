import assert from "node:assert";

import rubico from "rubico";
const { pipe, tryCatch, tap, get } = rubico;

import { buildDependenciesObject } from "../GcpBuildDependencies.js";
import { SubnetworkSchema } from "./fixture/fixture.js";

describe("GcpBuildDependencies", async function () {
  it(
    "subnetwork",
    tryCatch(
      pipe([
        tap((params) => {
          assert(true);
        }),
        () => SubnetworkSchema,
        buildDependenciesObject({}),
        tap((params) => {
          assert(true);
        }),
      ]),
      (error) => {
        throw error;
      }
    )
  );
});
