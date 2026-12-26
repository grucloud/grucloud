const assert = require("node:assert");
const ping = require("ping");
const { client } = require("@grucloud/ssh");
const { deploymentSsh } = require("@grucloud/core/utils/deploymentSsh.js");
const ssh = deploymentSsh(client);
const { retryCall } = require("@grucloud/core/Retry.js");

const testPing = ({ host }) =>
  ping.promise.probe(host, {
    timeout: 3,
  });

module.exports = ({ provider }) => {
  return {
    name: "azure hooks",
    onDeployed: {
      init: async () => {
        //console.log("azure onDeployed");
        const resources = provider.resources();
        const publicIpAddress = await resources.Network.PublicIPAddress[
          "rg-vm::ip-address"
        ].getLive();
        assert(publicIpAddress);
        const networkInterface = await resources.Network.NetworkInterface[
          "rg-vm::network-interface"
        ].getLive();
        assert(networkInterface);
        const vm = await resources.Compute.VirtualMachine[
          "rg-vm::vm"
        ].getLive();
        assert(vm, "vm not up");
        //Check network interface id of the vm
        assert.equal(
          vm.properties.networkProfile.networkInterfaces[0].id,
          networkInterface.id
        );

        // Check ipconfiguration between the publicIpAddress and the networkInterface
        assert.equal(
          publicIpAddress.properties.ipConfiguration.id,
          networkInterface.properties.ipConfigurations[0].id
        );
        //      assert.equal(serverInstance.PublicIpAddress, eipLive.PublicIp);
        const host = publicIpAddress.properties.ipAddress;

        return { host };
      },
      actions: [
        {
          name: "Ping VM",
          command: async ({ host }) => {
            if (process.env.CONTINUOUS_INTEGRATION) {
              // cannot ping from circleci container
              return;
            }
            const alive = await retryCall({
              name: `ping ${host}`,
              fn: async () => {
                const { alive } = await testPing({ host });
                if (!alive) {
                  throw Error(`cannot ping ${host} yet`);
                }
                return alive;
              },
              shouldRetryOnException: () => true,
              config: { retryCount: 20, retryDelay: 2e3 },
            });
            assert(alive, `cannot ping ${host}`);
          },
        },
        {
          name: "SSH VM",
          command: ({ host }) =>
            ssh({
              hostname: host,
              username: process.env.RG_VM_VM_ADMIN_USERNAME || "ops",
              password: process.env.RG_VM_VM_ADMIN_PASSWORD,
              retryCount: 100,
            }),
        },
      ],
    },
  };
};
