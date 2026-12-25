import { createRequire } from "node:module";
import { get, isIn, not, pipe } from "riocuru";

const pkg = createRequire(import.meta.url)("./package.json");

const config = () => ({
  projectName: pkg.name,
  includeGroups: [
    "CloudWatchLogs",
    "EC2",
    "IAM",
    "KMS",
    "NetworkFirewall",
    "Organisations",
    "RAM",
    "Route53",
    "Route53Resolver",
    "SSM",
  ],
  organisationManagement:
    "arn:aws:organizations::840541460064:organization/o-xs8pjirjbw",
  filterTags: pipe(
    get("Key"),
    not(
      isIn([
        "Env",
        "Environment",
        "Owner",
        "Product",
        "Project_ID",
        "automation",
      ])
    )
  ),
});

export { config as default, config as "module.exports" };
