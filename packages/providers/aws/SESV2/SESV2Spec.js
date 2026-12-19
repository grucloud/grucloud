import assert from "node:assert";
import rubico from "rubico";
const { tap, pipe, map, get } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { compareAws } from "../AwsCommon.js";
import { createAwsService } from "../AwsService.js";

const GROUP = "SESV2";

const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });

import { SESV2ConfigurationSet } from "./SESV2ConfigurationSet.js";
import { SESV2ConfigurationSetEventDestination } from "./SESV2ConfigurationSetEventDestination.js";
import { SESV2ContactList } from "./SESV2ContactList.js";
import { SESV2DedicatedIp } from "./SESV2DedicatedIp.js";
import { SESV2DedicatedIpPool } from "./SESV2DedicatedIpPool.js";
import { SESV2EmailIdentity } from "./SESV2EmailIdentity.js";
import { SESV2EmailTemplate } from "./SESV2EmailTemplate.js";

export default pipe([
  () => [
    SESV2ConfigurationSet({}),
    SESV2ConfigurationSetEventDestination({}),
    SESV2ContactList({}),
    SESV2DedicatedIpPool({}),
    SESV2DedicatedIp({}),
    SESV2EmailIdentity({}),
    SESV2EmailTemplate({}),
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
