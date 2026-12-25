import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { get, pipe } from "riocuru";
import { ApiGatewayV2Api } from "../Api.js";

const { filterLive, propertiesDefault } = ApiGatewayV2Api({});

const assertEqual = (expected) => (actual) =>
  assert.deepEqual(actual, expected);

const toCode = filterLive({ lives: [], providerConfig: {} });

describe("ApiGatewayV2 Api", () => {
  // Returned by the AWS Emulator
  it("gencode leaves out the values which are false by default", () =>
    pipe(
      {
        Name: "my-api",
        CorsConfiguration: { AllowCredentials: false, AllowMethods: ["GET"] },
        DisableSchemaValidation: false,
      },
      toCode,
      assertEqual({
        Name: "my-api",
        CorsConfiguration: { AllowMethods: ["GET"] },
      })
    ));

  it("gencode writes them when they are true", () =>
    pipe(
      {
        CorsConfiguration: { AllowCredentials: true },
        DisableSchemaValidation: true,
      },
      toCode,
      assertEqual({
        CorsConfiguration: { AllowCredentials: true },
        DisableSchemaValidation: true,
      })
    ));

  it("gencode accepts an API without CORS", () =>
    pipe({ Name: "my-api" }, toCode, assertEqual({ Name: "my-api" })));

  // The defaults are sent to AWS: it would add CORS to all the APIs
  it("has no default for CORS", () =>
    pipe(propertiesDefault, get("CorsConfiguration"), assertEqual(undefined)));
});
