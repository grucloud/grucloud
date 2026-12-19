import assert from "node:assert";
import rubico from "rubico";
const { tap, pipe, map } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { createAwsService } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";

const GROUP = "MQ";
const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });

import { MQBroker } from "./MQBroker.js";
import { MQConfiguration } from "./MQConfiguration.js";

// TODO MQUser
export default pipe([
  () => [
    //
    MQBroker({ compare }),
    MQConfiguration({ compare }),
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
