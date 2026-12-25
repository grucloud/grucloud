const { K8sProvider } = require("@grucloud/provider-k8s");

const Prometheus = require("../iac");

const createNamespace = () => [
  {
    type: "Namespace",
    properties: () => ({
      metadata: {
        name: "pgo",
      },
    }),
  },
];

exports.createStack = async ({ createProvider }) => {
  const provider = await createProvider(K8sProvider, {
    configs: [Prometheus.config],
    createResources: [createNamespace, Prometheus.createResources],
    manifests: await Prometheus.loadManifest(),
  });

  return {
    provider,
  };
};
