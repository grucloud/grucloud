import assert from "node:assert";
import rubico from "rubico";
const { tap, pipe, get, map, omit, lte, and, assign } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, isEmpty, first, size, when } = rubicoX;

import { createAwsService } from "../AwsService.js";

import { compareAws, isOurMinion } from "../AwsCommon.js";

import { CloudTrail } from "./CloudTrail.js";
import { CloudTrailChannel } from "./CloudTrailChannel.js";

import { CloudTrailEventDataStore } from "./CloudTrailEventDataStore.js";
// TODO
//const { CloudTrailOrganizationDelegatedAdmin } = require("./CloudTrailOrganizationDelegatedAdmin");

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CloudTrail.html
const GROUP = "CloudTrail";
const tagsKey = "Tags";
const compare = compareAws({ tagsKey });

export default pipe([
  () => [
    //
    CloudTrail({ compare }),
    CloudTrailChannel({ compare }),
    CloudTrailEventDataStore({ compare }),
    //CloudTrailOrganizationDelegatedAdmin({})
  ],
  map(
    pipe([
      createAwsService,
      defaultsDeep({
        group: GROUP,
        tagsKey,
        compare: compare({}),
        isOurMinion,
      }),
    ])
  ),
]);
