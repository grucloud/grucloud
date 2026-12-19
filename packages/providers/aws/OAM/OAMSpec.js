import assert from "node:assert";
import rubico from "rubico";
const { tap, pipe, map, get } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { createAwsService } from "../AwsService.js";
import { compareAws } from "../AwsCommon.js";

const GROUP = "OAM";

const compare = compareAws({});

import { OAMLink } from "./OAMLink.js";
import { OAMSink } from "./OAMSink.js";
import { OAMSinkPolicy } from "./OAMSinkPolicy.js";

export default pipe([
  () => [
    //
    OAMLink({}),
    OAMSink({}),
    OAMSinkPolicy({}),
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
