import assert from "node:assert/strict";
import { it } from "node:test";
import { filter, eq, get, includes, pipe, pluck } from "riocuru";
import { fnSpecs } from "../AwsProviderSpec.js";

// The other groups are left out when the project does not have their client of the AWS SDK.
it("IAM does not need the AWS SDK", () =>
  pipe(
    { region: "us-east-1", includeGroups: ["IAM"] },
    fnSpecs,
    pluck("groupType"),
    includes("IAM::Role"),
    assert.ok
  ));

it("S3 does not need the AWS SDK", () =>
  pipe(
    { region: "us-east-1", includeGroups: ["S3"] },
    fnSpecs,
    filter(eq(get("group"), "S3")),
    pluck("groupType"),
    (types) => assert.deepEqual(types, ["S3::Bucket", "S3::Object"])
  ));
