import { createRequire } from "node:module";
const pkg = createRequire(import.meta.url)("./package.json");
import { get, isIn, not, pipe } from "riocuru";

const config = () => ({
  projectName: pkg.name,
  includeGroups: [
    "ACM",
    "AutoScaling",
    "DynamoDB",
    "EC2",
    "EKS",
    "ElastiCache",
    "ElasticLoadBalancingV2",
    "IAM",
    "KMS",
    "MQ",
    "RDS",
    "Route53",
    "Route53Domains",
    "SSM",
  ],
  filterTags: pipe(get("Key"), not(isIn(["created-by", "environment-name"]))),
});

export { config as default, config as "module.exports" };
