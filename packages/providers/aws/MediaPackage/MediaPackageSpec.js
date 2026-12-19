import assert from "node:assert";
import rubico from "rubico";
const { tap, pipe, map, get } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { compareAws } from "../AwsCommon.js";
import { createAwsService } from "../AwsService.js";

const GROUP = "MediaPackage";

const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });

import { MediaPackageChannel } from "./MediaPackageChannel.js";
import { MediaPackageOriginEndpoint } from "./MediaPackageOriginEndpoint.js";

export default pipe([
  () => [
    //
    MediaPackageChannel({}),
    MediaPackageOriginEndpoint({}),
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
