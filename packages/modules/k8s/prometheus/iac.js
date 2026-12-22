import { readFile } from "node:fs/promises";
import yaml from "js-yaml";
import { pipe } from "riocuru";
export { createResources } from "./resources.js";

export const hooks = [];

export const config = () => ({});

export const loadManifest = pipe(
  () => readFile(new URL("./prometheus.yaml", import.meta.url), "utf8"),
  yaml.loadAll
);
