import assert from "node:assert";
import rubico from "rubico";
const { tap, pipe, map } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { createAwsService } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";
import { GlacierVault } from "./GlacierVault.js";
//const { GlacierVaultLock } = require("./GlacierVaultLock");

const GROUP = "Glacier";
const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });

export default pipe([
  () => [
    //
    GlacierVault({}),
    //GlacierVaultLock({}),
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
