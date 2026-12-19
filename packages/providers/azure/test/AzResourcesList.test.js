import assert from "node:assert";
import path from "node:path";
import fs from "node:fs/promises";
import { callProp, pipe, tap } from "riocuru";

import { AzureProvider } from "../AzureProvider.js";

describe("AzResourcesList", async function () {
  it("resourcesList", async function () {
    pipe(
      () => ({
        config: () => ({}),
      }),
      AzureProvider,
      callProp("resourcesList"),
      (content) =>
        fs.writeFile(
          path.resolve(
            import.meta.filename,
            "../../../../../bausaurus/docs/Providers/Azure/Resources/AzureResources.md"
          ),
          content
        )
    )();
  });
});
