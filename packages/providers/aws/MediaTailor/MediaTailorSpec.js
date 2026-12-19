import assert from "node:assert";
import rubico from "rubico";
const { tap, pipe, map, get } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { compareAws } from "../AwsCommon.js";
import { createAwsService } from "../AwsService.js";

const GROUP = "MediaTailor";

const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });

import { MediaTailorPlaybackConfiguration } from "./MediaTailorPlaybackConfiguration.js";

export default pipe([
  () => [
    //
    MediaTailorPlaybackConfiguration({}),
  ],
  map(
    pipe([
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
        tagsKey,
      }),
    ])
  ),
]);
