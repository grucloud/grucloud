import assert from "node:assert";
import rubico from "rubico";
const { tap, pipe, map, get } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { createAwsService } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";

const GROUP = "Account";

// No tags for Account
const compare = compareAws({});

import { AccountAlternateAccount } from "./AccountAlternateAccount.js";
import { AccountContactInformation } from "./AccountContactInformation.js";

export default pipe([
  () => [
    //
    AccountAlternateAccount({}),
    AccountContactInformation({}),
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
