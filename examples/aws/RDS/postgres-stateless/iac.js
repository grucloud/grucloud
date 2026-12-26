exports.createStack = () => ({
  providerFactory: require("@grucloud/provider-aws").AwsProvider,
  hooks: process.env.SSH_HOST_FINGERPRINT ? [require("./hook")] : [],
  createResources: require("./resources").createResources,
  config: require("./config"),
});
