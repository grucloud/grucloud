import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("Account", function () {
  it(
    "AccountAlternateAccount",
    pipe(
      () => ({
        groupType: "Account::AlternateAccount",
        skipDelete: true,
        skipGetById: true,
      }),
      awsResourceTest
    )
  );
  it(
    "ContactInformation",
    pipe(
      () => ({
        groupType: "Account::ContactInformation",
        skipDelete: true,
      }),
      awsResourceTest
    )
  );
});
