import assert from "node:assert/strict";
import { glob, readFile } from "node:fs/promises";
import path from "node:path";
import { it } from "node:test";
import { callProp, filter, pipe } from "riocuru";

const ROOT = path.join(import.meta.dirname, "..");

const IGNORED = ["node_modules/**", "**/test/**", "scripts/**"];

const findFiles = () => glob("**/*.js", { cwd: ROOT, exclude: IGNORED });

// The client of STS comes with @aws-sdk/credential-providers. gc does not use the last file.
const IMPORT = /^(import|\}).* from "@aws-sdk\/client-(?!sts")/m;
const NOT_LOADED = "AwsServiceAvailability.js";

const inRoot = (file) => path.join(ROOT, file);

const readText = (encoding) => (file) => readFile(file, encoding);

const importsClient = pipe(
  inRoot,
  readText("utf8"),
  callProp("match", IMPORT),
  Boolean
);

// A project only installs the clients of the services it uses, the other groups are left out.
it("the clients of the AWS SDK are loaded on demand", () =>
  pipe(
    {},
    findFiles,
    Array.fromAsync,
    filter((file) => importsClient(file)),
    (files) => assert.deepEqual(files, [NOT_LOADED])
  ));
