import { describe, it } from "node:test";
import { get, pipe, tryCatch } from "riocuru";

import { buildOmitPropertiesObject } from "../GcpBuildOmitProperties.js";
import { SubnetworkSchema } from "./fixture/fixture.js";

describe("GcpBuildOmitProperties", function () {
  it(
    "omit for subnetwork",
    pipe(() => SubnetworkSchema, buildOmitPropertiesObject({}))
  );
});
