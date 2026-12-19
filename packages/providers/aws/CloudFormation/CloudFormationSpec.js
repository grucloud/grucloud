import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, map, get } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { createAwsService } from "../AwsService.js";
import { compareAws } from "../AwsCommon.js";

import { CloudFormationStack } from "./CloudFormationStack.js";
import { CloudFormationStackSet } from "./CloudFormationStackSet.js";
import { CloudFormationType } from "./CloudFormationType.js";

const GROUP = "CloudFormation";

const compare = compareAws({});

export default pipe([
  () => [
    CloudFormationStack({}),
    CloudFormationStackSet({}),
    CloudFormationType({}),
  ],
  map(
    pipe([
      createAwsService,
      defaultsDeep({ group: GROUP, compare: compare({}) }),
    ])
  ),
]);
