import assert from "node:assert";
import path from "node:path";
import { describe, it } from "node:test";

import { testRunner, environments } from "../TestRunner.js";

import { assign, get, map, pipe, tap } from "riocuru";

const defaultDirectory = "../../../examples/aws/APIGateway";
const resolveFrom = (baseDir) => (name) => path.resolve(baseDir, name);

describe("TestRunner", function () {
  it(
    "test runner",
    pipe(
      () => [
        { name: "apigw-api-key" },
        { name: "apigw-canary-deployment-cdk" },
        { name: "apigw-client-certificate" },
      ],
      map(
        assign({
          directory: pipe(get("name"), resolveFrom(defaultDirectory)),
        })
      ),
      testRunner({
        command: "gc plan",
        environments,
      })
    )
  );
});
