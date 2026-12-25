const RedisStack = require("@grucloud/module-k8s-redis");

const namespace = { name: "test-redis" };

// TODO use RedisStack.hook
exports.createResources = ({ provider }) => [
  {
    type: "Namespace",
    properties: ({}) => ({
      metadata: namespace,
    }),
  },

  ...RedisStack.createResources({ provider, resources: { namespace } }),
];
