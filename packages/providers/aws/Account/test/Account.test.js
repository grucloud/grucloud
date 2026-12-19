import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("Account", async function () {
  it("AccountAlternateAccount", () =>
    pipe([
      () => ({
        groupType: "Account::AlternateAccount",
        skipDelete: true,
        skipGetById: true,
      }),
      awsResourceTest,
    ])());
  it("ContactInformation", () =>
    pipe([
      () => ({
        groupType: "Account::ContactInformation",
        skipDelete: true,
      }),
      awsResourceTest,
    ])());
});
