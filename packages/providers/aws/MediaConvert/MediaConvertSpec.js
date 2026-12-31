import assert from "node:assert";
import { defaultsDeep, get, map, pipe, tap } from "riocuru";

import { compareAws } from "../AwsCommon.js";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

const GROUP = "MediaConvert";

const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });

import { MediaConvertJobTemplate } from "./MediaConvertJobTemplate.js";
import { MediaConvertPreset } from "./MediaConvertPreset.js";
import { MediaConvertQueue } from "./MediaConvertQueue.js";

export default pipe(
  () => [
    //
    MediaConvertJobTemplate({}),
    MediaConvertPreset({}),
    MediaConvertQueue({}),
  ],
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
        tagsKey,
      })
    )
  )
);
