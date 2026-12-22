import path from "node:path";

import { eq, get, pipe, tryCatch } from "riocuru";

import { buildDependenciesFromBodyObject } from "../buildDependenciesFromBody.js";
import { NatGatewaySchema } from "./natGatewaySchema.js";

describe("buildDependenciesFromBody", function () {
  it(
    "buildDependenciesFromBody ",
    pipe(
      () => NatGatewaySchema,
      buildDependenciesFromBodyObject({ swagger: {} })
    )
  );
});
