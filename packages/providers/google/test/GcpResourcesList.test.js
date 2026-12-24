import assert from "node:assert";
import path from "node:path";
import fs from "node:fs/promises";
import { describe, it } from "node:test";
import { callProp, pipe, tap } from "riocuru";

import { GoogleProvider } from "../GoogleProvider.js";

describe("GcpResourcesList", function () {
  it("resourcesList", function () {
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
