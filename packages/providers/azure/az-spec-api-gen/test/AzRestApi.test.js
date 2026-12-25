import path from "node:path";
import { describe, it } from "node:test";

import { all, pipe } from "riocuru";

import { SpecGroupDirs } from "../../AzureSpecDirs.js";

import { processSwaggerFiles, processSwagger } from "../AzureRestApi.js";

//const specDir = "node_modules/azure-rest-api-specs/specification/";
const specDir = "../../../../../azure-rest-api-specs/specification/";

describe("AzureRestApi", function () {
  it.skip(
    "processSwagger compute",
    pipe(
      () =>
        path.resolve(
          process.cwd(),
          specDir,
          "compute/resource-manager/Microsoft.Compute/ComputeRP/stable/2021-07-01",
          "compute.json"
        ),
      processSwagger
    )
  );

  it.skip(
    "processSwagger webapp",
    pipe(
      () =>
        path.resolve(
          process.cwd(),
          specDir,
          "web/resource-manager/Microsoft.Web/stable/2021-02-01",
          "WebApps.json"
        ),
      processSwagger
    )
  );
  it(
    "processSwaggerFiles",
    pipe(
      all({
        directorySpec: () => path.resolve(process.cwd(), specDir),
        directoryDoc: () =>
          path.resolve(
            process.cwd(),
            "../../../../docusaurus/docs/azure/resources/"
          ),
        outputSchemaFile: () =>
          path.resolve(process.cwd(), "../", "schema", `AzureSchema.json`),
        filterDirs: () => SpecGroupDirs,
      }),
      processSwaggerFiles
    )
  );
});
