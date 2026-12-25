import { createRequire } from "node:module";
import { get, isIn, not, pipe } from "riocuru";

const pkg = createRequire(import.meta.url)("./package.json");

const config = () => ({
  projectName: pkg.name,
  includeGroups: ["CloudWatchLogs", "EC2", "IAM", "KMS", "NetworkFirewall"],
  filterTags: pipe(
    get("Key"),
    not(
      isIn([
        "createdBy",
        "Environment",
        "environment",
        "Owner",
        "Project",
        "Provisioner",
      ])
    )
  ),
});

export { config as default, config as "module.exports" };
