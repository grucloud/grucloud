import assert from "node:assert";
import { all, eq, find, first, get, or, pipe, tap } from "riocuru";
import Axios from "axios";
import { retryCallOnError } from "@grucloud/core/Retry.js";

const getHttpUrl = ({ provider }) =>
  pipe(
    () => ({ options: { types: ["ApiGatewayV2::Api"] } }),
    provider.listLives,
    get("results"),
    find(eq(get("groupType"), "ApiGatewayV2::Api")),
    get("resources"),
    first,
    get("live.ApiEndpoint"),
    tap((ApiEndpoint) => {
      assert(ApiEndpoint);
    })
  );

const getStage = ({ provider }) =>
  pipe(
    () => ({ options: { types: ["ApiGatewayV2::Stage"] } }),
    provider.listLives,
    get("results"),
    find(eq(get("groupType"), "ApiGatewayV2::Stage")),
    get("resources"),
    first,
    tap((params) => {
      assert(true);
    }),
    get("name"),
    tap((stageName) => {
      assert(stageName);
    })
  );

const hook = ({ provider }) => {
  return {
    name: "Http",
    onDeployed: {
      init: pipe(
        all({
          httpUrl: getHttpUrl({ provider }),
          stageName: getStage({ provider }),
        }),
        ({ httpUrl, stageName }) => ({
          axios: Axios.create({
            timeout: 15e3,
            baseURL: `${httpUrl}/${stageName}`,
            //headers: { "x-api-key": apiKey },
          }),
        })
      ),
      actions: [
        {
          name: "Query",
          command: pipe(({ axios }) =>
            retryCallOnError({
              name: `GET`,
              fn: () => axios.get("/my-function"),
              shouldRetryOnException: or(eq(get("error.code"), "ENOTFOUND")),
              isExpectedResult: pipe(
                tap((params) => {
                  assert(true);
                }),
                eq(get("status"), 200)
              ),
              config: { retryCount: 50, retryDelay: 5e3 },
            })
          ),
        },
      ],
    },
  };
};

export { hook as default, hook as "module.exports" };
