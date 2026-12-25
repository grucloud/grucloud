import { describe, it } from "node:test";
import { get, pipe, tryCatch } from "riocuru";

import { buildDependenciesObject } from "../GcpBuildDependencies.js";
import { SubnetworkSchema } from "./fixture/fixture.js";

describe("GcpBuildDependencies", function () {
  it(
    "subnetwork",
    pipe(() => SubnetworkSchema, buildDependenciesObject({}))
  );
});
