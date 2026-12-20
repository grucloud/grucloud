import assert from "node:assert";
import { defaultsDeep, get, map, pipe, tap } from "riocuru";
import { createAwsService } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";

const GROUP = "CUR";

// No tags
const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });

import { CURReportDefinition } from "./CURReportDefinition.js";

export default pipe(
  () => [
    //
    CURReportDefinition({}),
  ],
  map(
    pipe(
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
        tagsKey,
      })
    )
  )
);
