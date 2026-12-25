import { createRequire } from "node:module";
import { get, isIn, not, pipe } from "riocuru";

const pkg = createRequire(import.meta.url)("../package.json");

// https://www.npmjs.com/package/@aws-sdk/credential-providers#fromini
const config = () => ({
  projectName: pkg.name,
  credentials: { profile: "regionA" },
  filterTags: pipe(
    get("Key"),
    not(isIn(["costcenter", "environment", "ManagedBy"]))
  ),
  includeGroups: [
    "AutoScaling",
    "DynamoDB",
    "CodeBuild",
    "CodeDeploy",
    "EC2",
    "Route53",
    "Route53RecoveryControlConfig",
    "Route53RecoveryReadiness",
    "S3",
  ],
});

export { config as default, config as "module.exports" };
