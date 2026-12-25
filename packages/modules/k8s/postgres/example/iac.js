const { K8sProvider } = require("@grucloud/provider-k8s");
const PostgresStack = require("@grucloud/module-k8s-postgres");

const namespace = { name: "test-postgres" };

// TODO use PostgresStack.hook
const createResources = ({ provider }) => [
  {
    type: "Namespace",
    properties: ({}) => ({
      metadata: namespace,
    }),
  },

  {
    type: "PersistentVolume",
    properties: () => ({
      metadata: {
        name: provider.config.postgres.pvName,
        //namespace: namespace.name,
      },
      spec: {
        accessModes: ["ReadWriteOnce"],
        capacity: {
          storage: "2Gi",
        },
        hostPath: {
          path: "/data/pv0001/",
        },
      },
    }),
  },

  ...PostgresStack.createResources({ provider, resources: { namespace } }),
];

exports.createStack = async ({ createProvider }) => {
  const provider = await createProvider(K8sProvider, {
    createResources,
    configs: [require("./config"), PostgresStack.config],
  });

  return {
    provider,
  };
};
