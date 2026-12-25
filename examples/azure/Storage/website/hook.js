import assert from "node:assert";
import HttpClient from "@grucloud/core/HttpClient.js";
import { eq, get, pipe, tap } from "riocuru";
import { retryCallOnError } from "@grucloud/core/Retry.js";

const hook = ({ provider }) => {
  const client = HttpClient({
    timeout: 15e3,
  });
  return {
    onDeployed: {
      init: async () => {
        const resources = provider.resources();
        const storageAccount = await resources.Storage.StorageAccount[
          "rg-storage-web::gcstorageweb"
        ].getLive();
        assert(storageAccount);
        return { url: storageAccount.properties.primaryEndpoints.web };
      },
      actions: [
        {
          name: "get index.html",
          command: async ({ url }) =>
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
              config: { retryCount: 20, retryDelay: 5e3 },
            }),
        },
      ],
    },

    onDestroyed: {
      init: async () => {
        return {};
      },
      actions: [
        {
          name: "Perform check",
          command: async ({}) => {},
        },
      ],
    },
  };
};

export { hook as default, hook as "module.exports" };
