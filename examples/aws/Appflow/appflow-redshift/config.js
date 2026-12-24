const pkg = require("./package.json");
module.exports = () => ({
  projectName: pkg.name,
  includeGroups: ["Appflow", "EC2", "IAM", "Redshift", "S3"],
});
