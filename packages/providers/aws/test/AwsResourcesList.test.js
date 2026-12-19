import assert from "node:assert";
import path from "node:path";
import fs from "node:fs/promises";
import rubico from "rubico";
const { pipe, tap } = rubico;
import rubicoX from "rubico/x/index.js";
const { callProp } = rubicoX;

import { AwsProvider } from "../AwsProvider.js";

describe("AwsResourcesList", async function () {
  it("resourcesList", () =>
    pipe([
      () => ({
        config: () => ({ region: "us-east-1", includeAllResources: true }),
      }),
      AwsProvider,
      callProp("resourcesList"),
      (content) =>
        fs.writeFile(
          path.resolve(
            import.meta.filename,
            "../../../../../bausaurus/docs/Providers/AWS/Resources/AwsResources.md"
          ),
          content
        ),
    ])());
});
