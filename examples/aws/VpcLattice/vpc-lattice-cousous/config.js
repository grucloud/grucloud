import { createRequire } from "node:module";
const pkg = createRequire(import.meta.url)("./package.json");
import { get, isIn, not, pipe } from "riocuru";

const config = () => ({
  projectName: pkg.name,
  includeGroups: [
    "EC2",
    "ECS",
    "ElasticLoadBalancingV2",
    "IAM",
    "Lambda",
    "VpcLattice",
  ],
  filterTags: pipe(get("Key"), not(isIn(["Owner", "Project"]))),
});

export { config as default, config as "module.exports" };
