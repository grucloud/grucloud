import assert from "node:assert";
import { first, get, pipe } from "riocuru";
import HttpClient from "@grucloud/core/HttpClient.js";

import { retryCallOnError } from "@grucloud/core/Retry.js";

const hook = ({ provider }) => {
  const client = HttpClient({
    timeout: 15e3,
  });

  return {
    onDeployed: {
      init: async () => {
        const resources = provider.resources();
        const ingress = resources.Ingress.ingress;

        const ingressLive = await ingress.getLive();
        assert(ingressLive);
        const ingressIp = pipe(
          get("status.loadBalancer.ingress"),
          first,
          get("ip")
        )(ingressLive);
        assert(ingressIp);
        return { ingressIp };
      },
      actions: [
        {
          name: "Check webserver with http",
          command: async ({ ingressIp }) => {
            const url = `http://${ingressIp}`;
            await retryCallOnError({
              name: `get  ${ingressIp}`,
              fn: () => client.request(url),
              shouldRetryOnException: ({ error }) =>
                [404].includes(error.response?.status),
              isExpectedResult: (result) => {
                assert(result.headers["content-type"], `text/html`);
                return [200].includes(result.status);
              },
              config: { retryCount: 20, retryDelay: 5e3 },
            });
          },
        },
        {
          name: "Check api version",
          command: async ({ ingressIp }) => {
            const url = `http://${ingressIp}/api/v1/version`;
            await retryCallOnError({
              name: `get  ${ingressIp}`,
              fn: () => client.request(url),
              shouldRetryOnException: ({ error }) =>
                [502].includes(error.response?.status),
              isExpectedResult: (result) => {
                return [200].includes(result.status);
              },
              config: { retryCount: 20, retryDelay: 5e3 },
            });
          },
        },
      ],
    },

    onDestroyed: {
      init: async () => {
        return {};
      },
      actions: [],
    },
  };
};

export { hook as default, hook as "module.exports" };
