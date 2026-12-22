import { readFile } from "node:fs/promises";
import yaml from "js-yaml";
import { pipe } from "riocuru";
export { createResources } from "./resources.js";

export const config = () => ({});

export const loadManifest = pipe(
  () =>
    readFile(
      new URL("./aws-load-balancer-controller.yaml", import.meta.url),
      "utf8"
    ),
  yaml.loadAll
);
