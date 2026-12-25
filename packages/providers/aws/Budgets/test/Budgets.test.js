import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("Budgets", function () {
  it(
    "Budget",
    pipe(
      () => ({
        groupType: "Budgets::Budget",
        livesNotFound: ({ config }) => [
          {
            BudgetName: "b123",
            AccountId: config.accountId(),
          },
        ],
      }),
      awsResourceTest
    )
  );
  it.skip(
    "Budget",
    pipe(
      () => ({
        groupType: "Budgets::Action",
        livesNotFound: ({ config }) => [
          {
            BudgetName: "b123",
            AccountId: config.accountId(),
          },
        ],
      }),
      awsResourceTest
    )
  );
});
