import assert from "node:assert";

import rubico from "rubico";
const { pipe, tryCatch, tap, get } = rubico;

import { buildOmitPropertiesObject } from "../GcpBuildOmitProperties.js";
import { SubnetworkSchema } from "./fixture/fixture.js";

describe("GcpBuildOmitProperties", async function () {
  it(
    "omit for subnetwork",
    tryCatch(
      pipe([
        tap((params) => {
          assert(true);
        }),
        () => SubnetworkSchema,
        buildOmitPropertiesObject({}),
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
