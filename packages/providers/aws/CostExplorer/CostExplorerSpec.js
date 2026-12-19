import assert from "node:assert";
import rubico from "rubico";
const { map, pipe, tap } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { compareAws } from "../AwsCommon.js";

import { createAwsService } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CostExplorer.html

import { CostExplorerAnomalyMonitor } from "./CostExplorerAnomalyMonitor.js";
import { CostExplorerAnomalySubscription } from "./CostExplorerAnomalySubscription.js";
import { CostExplorerCostAllocationTag } from "./CostExplorerCostAllocationTag.js";
import { CostExplorerCostCategory } from "./CostExplorerCostCategory.js";

const GROUP = "CostExplorer";
const compare = compareAws({});

export default pipe([
  () => [
    CostExplorerAnomalyMonitor({}),
    CostExplorerAnomalySubscription({}),
    CostExplorerCostAllocationTag({}),
    CostExplorerCostCategory({}),
  ],
  map(
    pipe([
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
      }),
    ])
  ),
]);
