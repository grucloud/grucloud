import { assign } from "riocuru";
import { K8sProvider } from "@grucloud/provider-k8s";
import { createResources } from "./resources.js";
import config from "./config.js";

export const createStack = assign({
  provider: ({ createProvider }) =>
    createProvider(K8sProvider, { createResources, config }),
});
