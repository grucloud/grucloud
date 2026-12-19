import assert from "node:assert";
import path from "node:path";

import { testRunner, environments } from "../TestRunner.js";

import rubico from "rubico";
const { map, pipe, tap, get, assign } = rubico;

const defaultDirectory = "../../../examples/aws/APIGateway";

describe("TestRunner", function () {
  it("test runner", () =>
    pipe([
      () => [
        { name: "apigw-api-key" },
        { name: "apigw-canary-deployment-cdk" },
        { name: "apigw-client-certificate" },
      ],
      map(
        assign({
          directory: pipe([
            get("name"),
            (name) => path.resolve(defaultDirectory, name),
          ]),
        })
      ),
      testRunner({
        command: "gc plan",
        environments,
      }),
    ])());
});
