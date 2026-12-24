const assert = require("assert");
const { retryCallOnError } = require("@grucloud/core/Retry.js");
const { default: HttpClient } = require("@grucloud/core/HttpClient.js");

module.exports = ({ provider }) => {
  const client = HttpClient({
    timeout: 15e3,
  });

  return {
    onDeployed: {
      init: async () => {
        const resources = provider.resources();
        const service = await resources.run.Service[
          "starhackit-server"
        ].getLive();
        assert(service);
        const { url } = service.status;
        assert(url);

        return {
          url,
        };
      },
      actions: [
        {
          name: `get`,
          command: async ({ url }) => {
            await retryCallOnError({
              name: `get ${url}`,
              fn: () => client.request(url),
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
