const assert = require("assert");
const { default: HttpClient } = require("@grucloud/core/HttpClient.js");

const { retryCallOnError } = require("@grucloud/core/Retry.js");

module.exports = ({ stacks }) => {
  assert(stacks);
  //TODO from config
  const domainName = "grucloud.org";
  assert(domainName);

  const client = HttpClient({
    timeout: 15e3,
  });

  return {
    onDeployed: {
      init: async () => {},
      actions: [
        {
          name: `Check http://${domainName}`,
          command: async () => {
            const url = `http://${domainName}`;
            await retryCallOnError({
              name: `get ${domainName}`,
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
          name: `Check https://${domainName}`,
          command: async () => {
            const url = `https://${domainName}`;
            await retryCallOnError({
              name: `get ${domainName}`,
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
          name: `Check https://${domainName}/api/v1/version`,
          command: async () => {
            const url = `https://${domainName}/api/v1/version`;
            await retryCallOnError({
              name: `get ${domainName}`,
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
  };
};
