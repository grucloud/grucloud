import assert from "node:assert";
import rubico from "rubico";
const { map, pipe, tap } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { compareAws } from "../AwsCommon.js";

import { createAwsService } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/IVS.html

import { IVSChannel } from "./IVSChannel.js";
import { IVSPlaybackKeyPair } from "./IVSPlaybackKeyPair.js";
import { IVSRecordingConfiguration } from "./IVSRecordingConfiguration.js";

const GROUP = "IVS";
const tagsKey = "tags";

const compare = compareAws({ tagsKey, key: "key" });

export default pipe([
  () => [
    //
    IVSChannel({}),
    IVSPlaybackKeyPair({}),
    IVSRecordingConfiguration({}),
  ],
  map(
    pipe([
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
      }),
    ])
  ),
]);
