const { K8sProvider } = require("@grucloud/provider-k8s");
const ModuleCertManager = require("../iac");

const createNamespace = () => [
  {
    type: "Namespace",
    properties: () => ({
      metadata: {
        name: "cert-manager",
      },
    }),
  },
];

exports.createStack = async ({ createProvider }) => {
  const provider = await createProvider(K8sProvider, {
    createResources: [createNamespace, ModuleCertManager.createResources],
    configs: [require("./config"), ModuleCertManager.config],
    manifests: [...(await ModuleCertManager.loadManifest())],
  });

  return { provider };
};
