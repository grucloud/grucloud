import assert from "node:assert";
import path from "node:path";
import fs from "node:fs/promises";
import rubico from "rubico";
const { pipe, tap } = rubico;
import rubicoX from "rubico/x/index.js";
const { callProp } = rubicoX;

import { GoogleProvider } from "../GoogleProvider.js";

describe("GcpResourcesList", async function () {
  it("resourcesList", async function () {
    pipe([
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
        ),
    ])();
  });
});
