import assert from "node:assert";
import { retryCallOnError, retryCall } from "@grucloud/core/Retry.js";
import HttpClient from "@grucloud/core/HttpClient.js";
import { all, eq, get, isEmpty, not, or, pipe, some, tap } from "riocuru";

import { dnsEntryAdd, dnsEntryRemove } from "./route53Utils.js";

const hook = ({ resources, provider }) => {
  const { config } = provider;
  const bucketUrl = `https://${resources.bucketPublic.name}`;
  const bucketStorageUrl = `https://storage.googleapis.com/${resources.bucketPublic.name}`;
  const bucketUrlIndex = `${bucketStorageUrl}/index.html`;
  const bucketUrl404 = `${bucketStorageUrl}/404.html`;
  assert(resources.globalForwardingRule);

  const client = HttpClient({
    timeout: 5e3,
  });

  return {
    onDeployed: {
      init: pipe(
        all({
          sslCertificate: () => resources.sslCertificate.getLive(),
          globalForwardingRule: () => resources.globalForwardingRule.getLive(),
        }),
        tap.if(some(isEmpty), (result) => {
          throw Error(`cannot get live resources`);
        })
      ),
      actions: [
        {
          name: `add dns record for the load balancer`,
          command: ({ globalForwardingRule }) =>
            dnsEntryAdd({ globalForwardingRule, config }),
        },
        {
          name: `get ${bucketUrlIndex}`,
          command: async ({}) => {
            await retryCallOnError({
              name: `get  ${bucketUrlIndex}`,
              fn: () => client.request(bucketUrlIndex),
              shouldRetryOnException: ({ error }) => {
                return [404].includes(error.response?.status);
              },
              config: { retryCount: 20, retryDelay: 5e3 },
            });
          },
        },
        {
          name: `get ${bucketStorageUrl}`,
          command: async ({}) => {
            await retryCallOnError({
              name: `get  ${bucketStorageUrl}`,
              fn: () => client.request(bucketStorageUrl),
              shouldRetryOnException: ({ error }) => {
                return [404].includes(error.response?.status);
              },
              config: { retryCount: 20, retryDelay: 5e3 },
            });
          },
        },
        // {
        //   name: `get ${bucketUrl404}`,
        //   command: async ({}) => {
        //     await retryCallOnError({
        //       name: `get  ${bucketUrl404}`,
        //       fn: () => client.request(bucketUrl404),
        //       shouldRetryOnException: ({ error }) => {
        //         return [404].includes(error.response?.status);
        //       },
        //       config: { retryCount: 20, retryDelay: 5e3 },
        //     });
        //   },
        // },
        {
          name: `ssl certificate ready`,
          command: async ({ sslCertificate }) => {
            await retryCall({
              name: `check certificate status`,
              fn: pipe(
                () => resources.sslCertificate.getLive(),
                tap((result) => {
                  //console.log("certificate", result);
                }),
                get("certificate")
              ),
              isExpectedResult: not(isEmpty),
              config: { retryCount: 500, retryDelay: 10e3 },
            });
          },
        },
        {
          name: `get ${bucketUrl}`,
          command: async () => {
            await retryCallOnError({
              name: `get  ${bucketUrl}`,
              fn: () => client.request(bucketUrl),
              shouldRetryOnException: ({ error }) =>
                pipe(
                  tap(() => {
                    assert(true);
                  }),
                  () => error,
                  or(
                    eq(get("response.status"), 404),
                    eq(get("code"), "EPROTO")
                  ),
                  tap((xxx) => {
                    assert(true);
                  })
                )(),
              config: { retryCount: 500, retryDelay: 5e3 },
            });
          },
        },
      ],
    },
    onDestroyed: {
      init: pipe(() => ({})),
      actions: [
        {
          name: `remove the load balancer A DNS record`,
          command: () => dnsEntryRemove({ config }),
        },
      ],
    },
  };
};

export { hook as default, hook as "module.exports" };
