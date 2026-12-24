const assert = require("assert");

module.exports = ({
  resources: {
    lbc: { loadBalancer },
  },
}) => {
  return {
    onDeployed: {
      init: async () => {},
      actions: [{}],
    },

    onDestroyed: {
      init: async () => {
        return {};
      },
      actions: [],
    },
  };
};
