import assert from "node:assert";
import path from "node:path";

import { eq, get, pipe, tap, tryCatch } from "riocuru";

import { buildDependenciesFromBodyObject } from "../buildDependenciesFromBody.js";
import { NatGatewaySchema } from "./natGatewaySchema.js";

describe("buildDependenciesFromBody", function () {
  before(async function () {});

  it("buildDependenciesFromBody ", async function () {
    pipe(
      () => NatGatewaySchema,
      buildDependenciesFromBodyObject({ swagger: {} }),
      tap((params) => {
        assert(true);
      })
    )();
  });
});
