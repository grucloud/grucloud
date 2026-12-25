import assert from "node:assert";
import path from "node:path";
import fs from "node:fs/promises";
import { describe, it } from "node:test";
import { callProp, pipe, tap } from "riocuru";

import { K8sProvider } from "../K8sProvider.js";

describe("K8sResourcesList", function () {
  it(
    "resourcesList",
    pipe(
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
        )
    )
  );
});
