import assert from "node:assert";
import path from "node:path";
import fs from "node:fs/promises";
import { callProp, pipe, tap } from "riocuru";

import { GoogleProvider } from "../GoogleProvider.js";

describe("GcpResourcesList", async function () {
  it("resourcesList", async function () {
    pipe(
      () => ({
        config: () => ({}),
      }),
      GoogleProvider,
      callProp("resourcesList"),
      (content) =>
        fs.writeFile(
          path.resolve(
            import.meta.filename,
            "../../../../../bausaurus/docs/Providers/Google/Resources/GcpResources.md"
          ),
          content
        )
    )();
  });
});
