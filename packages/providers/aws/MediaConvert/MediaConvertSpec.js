import assert from "node:assert";
import rubico from "rubico";
const { tap, pipe, map, get } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { compareAws } from "../AwsCommon.js";
import { createAwsService } from "../AwsService.js";

const GROUP = "MediaConvert";

const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });

import { MediaConvertJobTemplate } from "./MediaConvertJobTemplate.js";
import { MediaConvertPreset } from "./MediaConvertPreset.js";
import { MediaConvertQueue } from "./MediaConvertQueue.js";

export default pipe([
  () => [
    //
    MediaConvertJobTemplate({}),
    MediaConvertPreset({}),
    MediaConvertQueue({}),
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
