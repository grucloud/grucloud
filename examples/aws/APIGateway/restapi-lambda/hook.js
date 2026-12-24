import assert from "node:assert";
import { append, eq, find, get, pipe, tap } from "riocuru";
import HttpClient from "@grucloud/core/HttpClient.js";
import { retryCallOnError } from "@grucloud/core/Retry.js";

const buildUrl =
  ({ provider }) =>
  ({ restApiId, stageName }) =>
    `https://${restApiId}.execute-api.${
      provider.getConfig().region
    }.amazonaws.com/${stageName}`;

const hook = ({ provider }) => {
  const client = HttpClient({
    timeout: 15e3,
  });

  return {
    name: "RestApi",
    onDeployed: {
      init: pipe(
        () => ({ options: { types: ["APIGateway::Stage"] } }),
        provider.listLives,
        get("results"),
        find(eq(get("groupType"), "APIGateway::Stage")),
        get("resources"),
        find(eq(get("live.stageName"), "dev")),
        get("live")
      ),
      actions: [
        {
          name: "Get /",
          command: pipe(
            tap(({ restApiId, stageName }) => {
              assert(restApiId);
              assert(stageName);
            }),
            buildUrl({ provider }),
            (url) =>
              retryCallOnError({
                name: `get ${url}`,
                fn: () => client.request(url),
                shouldRetryOnException: eq(get("error.response.status"), 404),
                isExpectedResult: pipe(
                  tap(({ headers }) => {
                    assert.equal(headers["content-type"], `text/html`);
                  }),
                  eq(get("status"), 200)
                ),
                config: { retryCount: 10, retryDelay: 5e3 },
              })
          ),
        },
        {
          name: "Get Pets",
          command: pipe(buildUrl({ provider }), append("/pets"), (url) =>
            retryCallOnError({
              name: `get ${url}`,
              fn: () => client.request(url),
              shouldRetryOnException: eq(get("error.response.status"), 404),
              isExpectedResult: pipe(eq(get("status"), 200)),
              config: { retryCount: 10, retryDelay: 5e3 },
            })
          ),
        },
        {
          name: "Create Pet",
          command: pipe(buildUrl({ provider }), append("/pets"), (url) =>
            retryCallOnError({
              name: `get ${url}`,
              fn: () =>
                client.request(url, {
                  method: "POST",
                  data: { type: "cat", price: 10 },
                }),
              isExpectedResult: pipe(
                tap((params) => {
                  assert(true);
                }),
                eq(get("status"), 200)
              ),
              config: { retryCount: 10, retryDelay: 5e3 },
            })
          ),
        },
      ],
    },
  };
};

export { hook as default, hook as "module.exports" };
