const assert = require("node:assert");
const { client } = require("@grucloud/ssh");
const { deploymentSsh } = require("@grucloud/core/utils/deploymentSsh.js");
const ssh = deploymentSsh(client);
module.exports = ({ provider }) => {
  assert(provider);
  return {
    onDeployed: {
      init: async () => {
        const resources = provider.resources();
        assert(resources);
        const ipLive = await resources.compute.Address[
          "ip-webserver-ssh-keys"
        ].getLive();
        assert(ipLive);
        const host = ipLive.address;
        return {
          host,
        };
      },
      actions: [
        {
          name: "SSH",
          command: ({ host }) =>
            ssh({
              hostname: host,
              username: "ubuntu",
              agent: process.env.SSH_AUTH_SOCK,
            }),
        },
      ],
    },
  };
};
