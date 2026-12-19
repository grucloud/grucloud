import assert from "node:assert";
import path from "node:path";
import fs from "node:fs/promises";
import rubico from "rubico";
const { pipe, tap } = rubico;
import rubicoX from "rubico/x/index.js";
const { callProp } = rubicoX;

import { K8sProvider } from "../K8sProvider.js";

describe("K8sResourcesList", async function () {
  it("resourcesList", async function () {
    pipe([
      () => ({
        config: () => ({}),
      }),
      K8sProvider,
      callProp("resourcesList"),
      (content) =>
        fs.writeFile(
          path.resolve(
            import.meta.filename,
            "../../../../../bausaurus/docs/Providers/Kubernetes/Resources/K8sResources.md"
          ),
          content
        ),
    ])();
  });
});
