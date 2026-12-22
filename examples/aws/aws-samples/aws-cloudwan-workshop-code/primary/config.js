import { createRequire } from "node:module";
import { get, isIn, not, pipe } from "riocuru";

const pkg = createRequire(import.meta.url)("../package.json");

// https://www.npmjs.com/package/@aws-sdk/credential-providers#fromini
const config = () => ({
  projectName: pkg.name,
  credentials: { profile: "north-virginia" },
  includeGroups: ["EC2"],
  filterTags: pipe(get("Key"), not(isIn(["Project", "Terraform"]))),
});

export { config as default, config as "module.exports" };
