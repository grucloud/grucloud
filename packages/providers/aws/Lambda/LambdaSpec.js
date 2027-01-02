import assert from "node:assert";
import { defaultsDeep, map, pipe } from "riocuru";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";
import { free } from "../AwsCost.js";

import { LambdaAlias } from "./LambdaAlias.js";
import { LambdaEventSourceMapping } from "./LambdaEventSourceMapping.js";
import { LambdaFunction } from "./Function.js";
import { LambdaLayer } from "./Layer.js";
import { LambdaPermission } from "./LambdaPermission.js";

const GROUP = "Lambda";
const compare = compareAws({});

export default pipe(
  () => [
    LambdaAlias({}),
    LambdaEventSourceMapping({ compare }),
    LambdaFunction({}),
    LambdaLayer({}),
    LambdaPermission({ compare }),
  ],
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
        cost: free,
      })
    )
  )
);
