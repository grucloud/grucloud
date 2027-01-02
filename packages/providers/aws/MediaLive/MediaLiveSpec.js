import assert from "node:assert";
import { all, defaultsDeep, map, pipe } from "riocuru";
import { compareAws } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/MediaLive.html

import { MediaLiveChannel } from "./MediaLiveChannel.js";
import { MediaLiveInput } from "./MediaLiveInput.js";
import { MediaLiveInputSecurityGroup } from "./MediaLiveInputSecurityGroup.js";
import { MediaLiveMultiplex } from "./MediaLiveMultiplex.js";
import { MediaLiveMultiplexProgram } from "./MediaLiveMultiplexProgram.js";

const GROUP = "MediaLive";

const compare = compareAws({});
const cost = createCost();

export default pipe(
  () => ({ compare, cost }),
  all([
    MediaLiveChannel,
    MediaLiveInput,
    MediaLiveInputSecurityGroup,
    MediaLiveMultiplex,
    MediaLiveMultiplexProgram,
  ]),
  map(pipe(withReadOnlyFields(import.meta.dirname), createAwsService)),
  map(
    defaultsDeep({
      group: GROUP,
      compare: compare({}),
    })
  )
);
