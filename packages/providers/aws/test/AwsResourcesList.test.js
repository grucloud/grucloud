import assert from "node:assert";
import path from "node:path";
import fs from "node:fs/promises";
import { describe, it } from "node:test";
import { callProp, pipe, tap } from "riocuru";

import { AwsProvider } from "../AwsProvider.js";

describe("AwsResourcesList", function () {
  it(
    "resourcesList",
    pipe(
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
        )
    )
  );
});
