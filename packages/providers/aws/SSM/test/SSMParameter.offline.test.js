import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { describe, it } from "node:test";
import { all, noop, pipe, tap } from "riocuru";
import { generateCode } from "../../gencodeTester.js";
import { SSMParameter } from "../SSMParameter.js";
import { createCost } from "../../AwsCost.js";

const spec = {
  ...SSMParameter({ cost: createCost() }),
  group: "SSM",
  type: "Parameter",
  groupType: "SSM::Parameter",
};

const readIn = (file) => (directory) =>
  readFile(path.join(directory, file), "utf-8");

describe("SSMParameter", () => {
  it("the value of a SecureString comes from the environment", (t) =>
    pipe(
      {
        spec,
        lives: [
          {
            Name: "/my/secret",
            ARN: "arn:secret",
            Type: "SecureString",
            Value: "my-password",
          },
          {
            Name: "/my/text",
            ARN: "arn:text",
            Type: "String",
            Value: "my-text",
          },
        ],
      },
      tap(() => t.mock.method(console, "log", noop)),
      generateCode,
      all({
        code: readIn("resources.js"),
        env: readIn("default.template.env"),
      }),
      ({ code, env }) => {
        assert.doesNotMatch(code, /my-password/);
        assert.match(code, /Value: process\.env\.MY_SECRET_VALUE/);
        assert.match(code, /Value: "my-text"/);
        assert.equal(env, "MY_SECRET_VALUE=\n");
      }
    ));
});
