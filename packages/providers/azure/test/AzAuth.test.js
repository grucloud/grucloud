import assert from "node:assert";
import { describe, it } from "node:test";
import { callProp, get, pipe, tap, tryCatch } from "riocuru";

import HttpClient from "@grucloud/core/HttpClient.js";
import { AzAuthorize } from "../AzAuthorize.js";

describe("AzAuth", function () {
  const { AZURE_TENANT_ID, AZURE_CLIENT_ID, AZURE_CLIENT_SECRET } = process.env;
  assert(AZURE_TENANT_ID);
  it("AzAuthorize ok", () =>
    pipe(
      {
        tenantId: AZURE_TENANT_ID,
        appId: AZURE_CLIENT_ID,
        password: AZURE_CLIENT_SECRET,
      },
      tryCatch(
        pipe(
          AzAuthorize({}),
          tap((bearerToken) => {
            assert(bearerToken);
          })
        ),
        () => {
          assert(false);
        }
      )
    ));
  it(
    "get objectId",
    tryCatch(
      pipe(
        () => ({
          tenantId: AZURE_TENANT_ID,
          appId: AZURE_CLIENT_ID,
          password: AZURE_CLIENT_SECRET,
        }),
        AzAuthorize({
          resource: "https://graph.microsoft.com",
        }),
        tap((bearerToken) => {
          assert(bearerToken);
        }),
        (bearerToken) => ({
          baseURL: "https://graph.microsoft.com",
          onHeaders: () => ({
            Authorization: `Bearer ${bearerToken}`,
          }),
        }),
        HttpClient,
        //callProp("get", `v1.0/users/`),
        callProp("get", `v1.0/servicePrincipals(appId='${AZURE_CLIENT_ID}')`),
        tap((result) => {
          assert(result);
        }),
        get("data.id"),
        tap((id) => {
          assert(id);
        })
      ),
      (error) => {
        assert(false);
      }
    )
  );
});
