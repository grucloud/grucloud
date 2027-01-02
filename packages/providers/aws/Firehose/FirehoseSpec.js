import assert from "node:assert";
import { all, defaultsDeep, map, pipe } from "riocuru";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { isOurMinion, compareAws } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";
import { FirehoseDeliveryStream } from "./FirehoseDeliveryStream.js";

const GROUP = "Firehose";

const tagsKey = "Tags";

const compare = compareAws({ tagsKey });
const cost = createCost(import.meta.dirname);

export default pipe(
  () => ({ compare, cost }),
  all([
    //
    FirehoseDeliveryStream,
  ]),
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        isOurMinion,
        tagsKey,
        compare: compare({}),
      })
    )
  )
);
