import assert from "node:assert";
import { all, defaultsDeep, map, pipe, tap } from "riocuru";

import { createCost } from "../AwsCost.js";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";

const GROUP = "MQ";
const tagsKey = "Tags";
const cost = createCost(import.meta.dirname);
const compare = compareAws({ tagsKey, key: "Key" });

import { MQBroker } from "./MQBroker.js";
import { MQConfiguration } from "./MQConfiguration.js";

// TODO MQUser
export default pipe(
  () => ({ compare, cost }),
  all([MQBroker, MQConfiguration]),
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
      })
    )
  )
);
