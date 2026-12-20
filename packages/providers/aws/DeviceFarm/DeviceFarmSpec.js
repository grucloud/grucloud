import assert from "node:assert";
import { defaultsDeep, get, map, pipe, tap } from "riocuru";
import { createAwsService } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";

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
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
        tagsKey,
      })
    )
  )
);
