import assert from "node:assert";
import rubico from "rubico";
const { map, pipe, tap } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { compareAws } from "../AwsCommon.js";

import { createAwsService } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/MediaLive.html

import { MediaLiveChannel } from "./MediaLiveChannel.js";
import { MediaLiveInput } from "./MediaLiveInput.js";
import { MediaLiveInputSecurityGroup } from "./MediaLiveInputSecurityGroup.js";
import { MediaLiveMultiplex } from "./MediaLiveMultiplex.js";
import { MediaLiveMultiplexProgram } from "./MediaLiveMultiplexProgram.js";

const GROUP = "MediaLive";

const compare = compareAws({});

export default pipe([
  () => [
    MediaLiveChannel({}),
    MediaLiveInput({}),
    MediaLiveInputSecurityGroup({}),
    MediaLiveMultiplex({}),
    MediaLiveMultiplexProgram({}),
  ],
  map(createAwsService),
  map(
    defaultsDeep({
      group: GROUP,
      compare: compare({}),
    })
  ),
]);
