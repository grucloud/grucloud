import assert from "node:assert";
import { defaultsDeep, get, map, pipe, tap } from "riocuru";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";

const GROUP = "MSK";
const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });

import { MSKClusterV2 } from "./MSKClusterV2.js";
import { MSKConfiguration } from "./MSKConfiguration.js";

export default pipe(
  () => [
    //
    MSKConfiguration({}),
    MSKClusterV2({}),
  ],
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
