import { access } from "node:fs/promises";
import path from "node:path";
import { get, identity, pipe, switchCase, tap, tryCatch } from "riocuru";
import { readProfilesFile } from "@grucloud/core/cli/providers/awsProfilesFile.js";

// { "profiles": ["e2e-alpha", "e2e-bravo"] }, not in git: each user has its own profiles
const CONFIG_FILE = path.join(import.meta.dirname, "config.json");

// The profiles of config.json, or undefined without this file
const readDefaultConfig = pipe(
  tryCatch(
    pipe(tap(access), () => true),
    () => false
  ),
  switchCase(identity, () => readProfilesFile(CONFIG_FILE), undefined)
);

// The file given with --config must exist.
export const readConfigProfiles = switchCase(
  get("config"),
  pipe(get("config"), readProfilesFile),
  () => readDefaultConfig(CONFIG_FILE)
);
