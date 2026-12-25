const { execFileSync } = require("node:child_process");
const path = require("node:path");

// The certificates are not in git: create them, unless they are already there.
execFileSync(
  path.resolve(__dirname, "../../ACM/certificate-import/generate_certs.sh"),
  [path.resolve(__dirname, "pki")],
  { stdio: "pipe" }
);

exports.createStack = () => ({
  providerFactory: require("@grucloud/provider-aws").AwsProvider,
  createResources: require("./resources").createResources,
  config: require("./config"),
});
