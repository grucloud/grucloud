import { createRequire } from "node:module";
const pkg = createRequire(import.meta.url)("./package.json");
import { get, isIn, not, pipe } from "riocuru";

const config = () => ({
  projectName: pkg.name,
  includeGroups: ["Firehose", "IAM", "S3", "Lambda", "SNS", "SQS"],
  filterTags: pipe(
    get("Key"),
    not(isIn(["pattern", "repository", "deployed_by"]))
  ),
});

export { config as default, config as "module.exports" };
