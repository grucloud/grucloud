import assert from "node:assert";
import path from "node:path";
import fs from "node:fs/promises";
import { describe, it } from "node:test";
import { callProp, pipe, tap } from "riocuru";

import { AzureProvider } from "../AzureProvider.js";

describe("AzResourcesList", function () {
  it(
    "resourcesList",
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
    )
  );
});
