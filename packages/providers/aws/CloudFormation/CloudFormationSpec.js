import assert from "node:assert";
import { all, defaultsDeep, get, map, pipe } from "riocuru";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";
import { compareAws } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";

import { CloudFormationStack } from "./CloudFormationStack.js";
import { CloudFormationStackSet } from "./CloudFormationStackSet.js";
import { CloudFormationType } from "./CloudFormationType.js";

const GROUP = "CloudFormation";

const compare = compareAws({});
const cost = createCost();

export default pipe(
  () => ({ compare, cost }),
  all([CloudFormationStack, CloudFormationStackSet, CloudFormationType]),
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({ group: GROUP, compare: compare({}) })
    )
  )
);
