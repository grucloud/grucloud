import assert from "node:assert";
import rubico from "rubico";
const { pipe, map } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { createAwsService } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";

import { LambdaAlias } from "./LambdaAlias.js";
import { LambdaEventSourceMapping } from "./LambdaEventSourceMapping.js";
import { LambdaFunction } from "./Function.js";
import { LambdaLayer } from "./Layer.js";
import { LambdaPermission } from "./LambdaPermission.js";

const GROUP = "Lambda";
const compare = compareAws({});

export default pipe([
  () => [
    LambdaAlias({}),
    LambdaEventSourceMapping({ compare }),
    LambdaFunction({}),
    LambdaLayer({}),
    LambdaPermission({}),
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
