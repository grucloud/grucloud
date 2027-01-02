import assert from "node:assert";
import { all, defaultsDeep, get, map, pipe, tap } from "riocuru";
import { createCost } from "../AwsCost.js";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";

const GROUP = "MWAA";
const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });
const cost = createCost(import.meta.dirname);

import { MWAAEnvironment } from "./MWAAEnvironment.js";

export default pipe(
  () => ({ cost }),
  all([MWAAEnvironment]),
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
