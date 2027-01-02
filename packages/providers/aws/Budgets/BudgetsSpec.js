import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";

import { createAwsService } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";
import { free } from "../AwsCost.js";

const GROUP = "Budgets";

const tagsKey = "Tags";
const compare = compareAws({ tagsKey });

import { BudgetsBudget } from "./BudgetsBudget.js";

export default pipe(
  () => [BudgetsBudget({ compare })],
  map(
    pipe(
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
        cost: free,
        tagsKey,
      })
    )
  )
);
