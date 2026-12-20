import assert from "node:assert";
import { defaultsDeep, get, map, pipe, tap } from "riocuru";

import { compareAws } from "../AwsCommon.js";
import { createAwsService } from "../AwsService.js";

const GROUP = "MediaTailor";

const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });

import { MediaTailorPlaybackConfiguration } from "./MediaTailorPlaybackConfiguration.js";

export default pipe(
  () => [
    //
    MediaTailorPlaybackConfiguration({}),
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
