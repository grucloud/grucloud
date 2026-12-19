import assert from "node:assert";
import rubico from "rubico";
const { map, pipe, tap } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { compareAws } from "../AwsCommon.js";

import { createAwsService } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Shield.html

import { ShieldProtection } from "./ShieldProtection.js";
import { ShieldProtectionGroup } from "./ShieldProtectionGroup.js";
import { ShieldProtectionHealthCheckAssociation } from "./ShieldProtectionHealthCheckAssociation.js";

const GROUP = "Shield";

const compare = compareAws({});

export default pipe([
  () => [
    ShieldProtection({}),
    ShieldProtectionGroup({}),
    ShieldProtectionHealthCheckAssociation({}),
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
