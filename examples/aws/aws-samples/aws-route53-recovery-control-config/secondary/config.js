const pkg = require("../package.json");
// https://www.npmjs.com/package/@aws-sdk/credential-providers#fromini
module.exports = () => ({
  projectName: pkg.name,
  credentials: { profile: "regionB" },
  includeGroups: ["AutoScaling", "DynamoDB", "EC2"],
  // The global resources, such as IAM and Route53, are in the primary region
  noGlobalEndpoint: true,
});
