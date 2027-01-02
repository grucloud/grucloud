import assert from "node:assert";
import { defaultsDeep, get, map, pipe, tap } from "riocuru";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";
import { free } from "../AwsCost.js";

const GROUP = "DeviceFarm";

const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });

import { DeviceFarmProject } from "./DeviceFarmProject.js";

export default pipe(
  () => [
    //
    DeviceFarmProject({}),
  ],
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
        cost: free,
        tagsKey,
      })
    )
  )
);
