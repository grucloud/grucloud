import assert from "node:assert";
import rubico from "rubico";
const { tap, pipe, map } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { createAwsService } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";

const GROUP = "Cloud9";

const tagsKey = "tags";
const compare = compareAws({ tagsKey, key: "key" });

import { Cloud9Environment } from "./Cloud9Environment.js";
import { Cloud9EnvironmentMembership } from "./Cloud9EnvironmentMembership.js";

export default pipe([
  () => [
    //
    Cloud9Environment({ compare }),
    Cloud9EnvironmentMembership({ compare }),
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
