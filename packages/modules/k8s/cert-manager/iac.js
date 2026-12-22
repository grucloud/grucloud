import { readFile } from "node:fs/promises";
import yaml from "js-yaml";
import { pipe } from "riocuru";
import hook from "./hook.js";

export { createResources } from "./resources.js";

export const hooks = [hook];

export const config = () => ({});

export const loadManifest = pipe(
  () => readFile(new URL("./cert-manager.yaml", import.meta.url), "utf8"),
  yaml.loadAll
);

export const isProviderUp = ({ resources }) =>
  resources.certificaterequestsCertManagerIoCustomResourceDefinition.getLive();
