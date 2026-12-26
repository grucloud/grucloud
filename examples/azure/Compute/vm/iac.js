const { AzureProvider } = require("@grucloud/provider-azure");

const { createResources } = require("./resources");

exports.createStack = () => ({
  providerFactory: AzureProvider,
  hooks: process.env.SSH_HOST_FINGERPRINT ? [require("./hook")] : [],
  createResources,
  config: require("./config"),
});
