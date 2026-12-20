import assert from "node:assert";

import { get, pipe, tap, tryCatch } from "riocuru";

import { buildOmitPropertiesObject } from "../GcpBuildOmitProperties.js";
import { SubnetworkSchema } from "./fixture/fixture.js";

describe("GcpBuildOmitProperties", function () {
  it(
    "omit for subnetwork",
    pipe(
      tap((params) => {
        assert(true);
      }),
      () => SubnetworkSchema,
      buildOmitPropertiesObject({}),
      tap((params) => {
        assert(true);
      })
    )
  );
});
