import { createRequire } from "node:module";
const pkg = createRequire(import.meta.url)("./package.json");
import { get, isIn, not, pipe } from "riocuru";

const config = () => ({
  projectName: pkg.name,
  includeGroups: [
    "Aps",
    "ACM",
    "AutoScaling",
    "Cloud9",
    "CloudWatchEvents",
    "DynamoDB",
    "EC2",
    "EFS",
    "EKS",
    "ElasticLoadBalancingV2",
    "Grafana",
    "IAM",
    "KMS",
    "Lambda",
    "RDS",
    "Route53",
    "Route53Domains",
    "SecretsManager",
    "SQS",
    "SSM",
  ],
  filterTags: pipe(get("Key"), not(isIn(["created-by", "env"]))),
});

export { config as default, config as "module.exports" };
