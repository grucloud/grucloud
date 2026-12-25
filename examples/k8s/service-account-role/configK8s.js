const pkg = require("./package.json");

module.exports = () => ({
  projectName: pkg.name,
  namespaceName: "service-account-role",
});
