import assert from "node:assert";
import rubico from "rubico";
const { tap, pipe, map, get } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { createAwsService } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";

const GROUP = "SSMContacts";
const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });

import { SSMContactsContact } from "./SSMContactsContact.js";
import { SSMContactsContactChannel } from "./SSMContactsContactChannel.js";
import { SSMContactsPlan } from "./SSMContactsPlan.js";

export default pipe([
  () => [
    //
    SSMContactsContact({}),
    SSMContactsContactChannel({}),
    SSMContactsPlan({}),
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
