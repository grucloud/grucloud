import { readFile } from "node:fs/promises";
import { loadAll } from "@grucloud/yaml";
import { pipe } from "riocuru";
import hook from "./hook.js";

export { createResources } from "./resources.js";

export const hooks = [hook];

export const config = () => ({});

export const loadManifest = pipe(
  () => readFile(new URL("./cert-manager.yaml", import.meta.url), "utf8"),
  loadAll
);

export const isProviderUp = ({ provider }) =>
  provider
    .resources()
    .CustomResourceDefinition["certificaterequests.cert-manager.io"].getLive();
