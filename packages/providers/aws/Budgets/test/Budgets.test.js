import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap } = rubico;

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("Budgets", async function () {
  it("Budget", () =>
    pipe([
      () => ({
        groupType: "Budgets::Budget",
        livesNotFound: ({ config }) => [
          {
            BudgetName: "b123",
            AccountId: config.accountId(),
          },
        ],
      }),
      awsResourceTest,
    ])());
  it.skip("Budget", () =>
    pipe([
      () => ({
        groupType: "Budgets::Action",
        livesNotFound: ({ config }) => [
          {
            BudgetName: "b123",
            AccountId: config.accountId(),
          },
        ],
      }),
      awsResourceTest,
    ])());
});
