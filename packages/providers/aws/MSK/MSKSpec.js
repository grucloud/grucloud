import assert from "node:assert";
import { all, defaultsDeep, get, map, pipe, tap } from "riocuru";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";

const GROUP = "MSK";
const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });
const cost = createCost(import.meta.dirname);

import { MSKClusterV2 } from "./MSKClusterV2.js";
import { MSKConfiguration } from "./MSKConfiguration.js";

export default pipe(
  () => ({ cost }),
  all([MSKConfiguration, MSKClusterV2]),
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
