import assert from "node:assert";
import { defaultsDeep, get, map, pipe, tap } from "riocuru";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";
import { free } from "../AwsCost.js";

const GROUP = "Fis";
const tagsKey = "tags";
const compare = compareAws({ tagsKey, key: "key" });

import { FisExperimentTemplate } from "./FisExperimentTemplate.js";

export default pipe(
  () => [
    //
    FisExperimentTemplate({}),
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
