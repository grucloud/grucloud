import assert from "node:assert";
import rubico from "rubico";
const { map, pipe, tap, get, omit } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { compareAws } from "../AwsCommon.js";
import { createAwsService } from "../AwsService.js";

import { IotAuthorizer } from "./IotAuthorizer.js";

const GROUP = "IoT";

const tagsKey = "tags";

const compare = compareAws({ tagsKey, key: "Key" });

export default pipe([
  () => [
    //
    IotAuthorizer({ compare }),
  ],
  map(
    pipe([
      createAwsService,
      defaultsDeep({
        group: GROUP,
        tagsKey,
        compare: compare({}),
      }),
    ])
  ),
]);
