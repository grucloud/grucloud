import assert from "node:assert";
import { httpRequest } from "@grucloud/core/HttpClient.js";
import Path from "node:path";
import { all, get, pipe, switchCase, tap } from "riocuru";
import { getWebIdentityToken } from "@grucloud/core/getJwt.js";

const AZ_AUTHORIZATION_URL = "https://login.microsoftonline.com/";

const AzAuthorizeServicePrincipal =
  ({ resource = "https://management.azure.com/", scope }) =>
  ({ tenantId, appId, password }) =>
    pipe(
      tap((params) => {
        assert(tenantId, "missing tenantId");
        assert(appId, "missing appId");
        assert(password, "missing password");
      }),
      all({
        method: "POST",
        url: () => Path.join(AZ_AUTHORIZATION_URL, tenantId, "oauth2/token"),
        headers: () => ({
          "content-type": "application/x-www-form-urlencoded",
        }),
        data: () =>
          new URLSearchParams({
            grant_type: "client_credentials",
            client_id: appId,
            client_secret: password,
            resource,
            scope,
          }),
      }),
      httpRequest,
      get("data.access_token"),
      tap((bearerToken) => {
        assert(bearerToken);
      })
    )();

const AzAuthorizeFederated =
  ({ resource }) =>
  ({ tenantId, appId }) =>
    pipe(
      tap((params) => {
        assert(tenantId, "missing tenantId");
        assert(appId, "missing appId");
      }),
      () => ({
        audience:
          process.env.AZURE_OAUTH_AUDIENCE ?? "api://AzureADTokenExchange",
      }),
      getWebIdentityToken,
      (WebIdentityToken) => ({
        method: "POST",
        url: Path.join(AZ_AUTHORIZATION_URL, tenantId, "oauth2/v2.0/token"),
        headers: { "content-type": "application/x-www-form-urlencoded" },
        data: new URLSearchParams({
          grant_type: "client_credentials",
          client_assertion_type:
            "urn:ietf:params:oauth:client-assertion-type:jwt-bearer",
          client_assertion: WebIdentityToken,
          client_id: appId,
          scope: `${resource}/.default`,
        }),
      }),
      httpRequest,
      get("data.access_token"),
      tap((access_token) => {
        assert(access_token);
      })
    )();

export const AzAuthorize = pipe(
  switchCase(
    pipe(() => process.env.AZURE_USE_OAUTH),
    AzAuthorizeFederated,
    AzAuthorizeServicePrincipal
  )
);
