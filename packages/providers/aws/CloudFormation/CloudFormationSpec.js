import assert from "node:assert";
import { defaultsDeep, get, map, pipe, tap } from "riocuru";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";
import { compareAws } from "../AwsCommon.js";

import { CloudFormationStack } from "./CloudFormationStack.js";
import { CloudFormationStackSet } from "./CloudFormationStackSet.js";
import { CloudFormationType } from "./CloudFormationType.js";

const GROUP = "CloudFormation";

const compare = compareAws({});

export default pipe(
  () => [
    CloudFormationStack({}),
    CloudFormationStackSet({}),
    CloudFormationType({}),
  ],
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({ group: GROUP, compare: compare({}) })
    )
  )
);
