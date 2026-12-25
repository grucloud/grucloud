import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";
import { createAwsService } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";

import { EMRServerlessApplication } from "./EMRServerlessApplication.js";

const GROUP = "EMRServerless";
const tagsKey = "tags";
const compare = compareAws({ tagsKey, key: "key" });

export default pipe(
  () => [
    //
    EMRServerlessApplication({}),
  ],
  map(
    pipe(
      createAwsService,
      defaultsDeep({
        group: GROUP,
        tagsKey,
        compare: compare({}),
      })
    )
  )
);
