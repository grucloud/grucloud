import assert from "node:assert";

import { get, pipe, tap, tryCatch } from "riocuru";

import { buildDependenciesObject } from "../GcpBuildDependencies.js";
import { SubnetworkSchema } from "./fixture/fixture.js";

describe("GcpBuildDependencies", async function () {
  it(
    "subnetwork",
    tryCatch(
      pipe(
        tap((params) => {
          assert(true);
        }),
        () => SubnetworkSchema,
        buildDependenciesObject({}),
        tap((params) => {
          assert(true);
        })
      ),
      (error) => {
        throw error;
      }
    )
  );
});
