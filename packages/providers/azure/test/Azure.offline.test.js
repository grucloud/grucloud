import assert from "node:assert";
import { before, describe, it, mock } from "node:test";
import { callProp, get, pipe, pluck, switchCase, tap } from "riocuru";
import { createLives } from "@grucloud/core/Lives.js";
import { AzureProvider } from "../AzureProvider.js";

// These tests need no Azure account: fetch is a mock.
process.env = {
  ...process.env,
  AZURE_USE_OAUTH: "",
  AZURE_TENANT_ID: "tenant",
  AZURE_SUBSCRIPTION_ID: "subscription",
  AZURE_CLIENT_ID: "client",
  AZURE_CLIENT_SECRET: "secret",
};

const mockFetch = () =>
  mock.method(
    globalThis,
    "fetch",
    pipe(
      switchCase(
        callProp("includes", "oauth2/token"),
        { access_token: "my-token" },
        callProp("includes", "servicePrincipals"),
        { id: "my-object-id" },
        { value: [{ type: "Microsoft.Network/virtualNetworks" }] }
      ),
      Response.json
    )
  );

const createProvider = () =>
  AzureProvider({
    config: () => ({ location: "uksouth" }),
    createResources: () => [],
  });

const listClientTypes = pipe(callProp("getClients"), pluck("spec.groupType"));

describe("Azure start", function () {
  before(mockFetch);

  it(
    "only the types which are live are listed once started",
    pipe(
      createProvider,
      tap(
        pipe(
          listClientTypes,
          tap((types) => {
            assert(types.includes("Compute::VirtualMachine"));
          })
        )
      ),
      tap(callProp("start", {})),
      listClientTypes,
      tap((types) => {
        assert(types.includes("Network::VirtualNetwork"));
        assert(types.includes("Resources::ResourceGroup"));
        assert(!types.includes("Compute::VirtualMachine"));
      })
    )
  );

  it(
    "the config has the token and the object id once started",
    pipe(
      createProvider,
      tap(callProp("start", {})),
      get("config"),
      tap(({ bearerToken, objectId }) => {
        assert.equal(bearerToken("https://management.azure.com"), "my-token");
        assert.equal(objectId(), "my-object-id");
      })
    )
  );

  it(
    "lives follows setLives",
    pipe(createProvider, (provider) =>
      pipe(
        createLives,
        tap(provider.setLives),
        tap((lives) => {
          assert.equal(provider.lives, lives);
        })
      )()
    )
  );
});
