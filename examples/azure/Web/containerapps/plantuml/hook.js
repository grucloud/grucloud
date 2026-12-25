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
        const containerApp = await resources.Web.ContainerApp[
          "rg-plantuml::plantuml"
        ].getLive();
        assert(containerApp);
        const url = `https://${containerApp.properties.configuration.ingress.fqdn}`;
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
              config: { retryCount: 50, retryDelay: 5e3 },
            });
          },
        },
      ],
    },
  };
};
