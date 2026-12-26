import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { describe, it } from "node:test";
import { noop, pipe, tap } from "riocuru";
import { generateCode } from "../../gencodeTester.js";
import { SSOAdminInstance } from "../SSOAdminInstance.js";

const readCode = (directory) =>
  readFile(path.join(directory, "resources.js"), "utf-8");

const spec = {
  omitPropertiesExtra: [],
  omitPropertiesDiff: [],
  propertiesDefaultArray: [],
  ...SSOAdminInstance({}),
  group: "SSOAdmin",
  groupType: "SSOAdmin::Instance",
};

const generate = pipe(
  (live) => ({ spec, lives: [live] }),
  generateCode,
  readCode
);

const silence = (t) => tap(() => t.mock.method(console, "log", noop));

const assertMatch = (regexp) => (code) => assert.match(code, regexp);

const assertNoMatch = (regexp) => (code) => assert.doesNotMatch(code, regexp);

describe("SSOAdmin Instance", () => {
  it("gencode leaves out the values set by AWS", (t) =>
    pipe(
      {
        InstanceArn: "arn:aws:sso:::instance/ssoins-1",
        Name: "my-instance",
        CreatedDate: 1798291528.34,
        IdentityStoreArn:
          "arn:aws:identitystore::123456789012:identitystore/d-1",
        OwnerAccountId: "123456789012",
        PrimaryRegion: "us-east-1",
        Regions: [{ RegionName: "us-east-1", AddedDate: 1798291528.34 }],
        State: { Name: "ACTIVE" },
        Status: "ACTIVE",
      },
      silence(t),
      generate,
      tap(assertNoMatch(/CreatedDate|Arn|OwnerAccountId|Region|State|Status/)),
      assertMatch(/Name: "my-instance"/)
    ));
});
