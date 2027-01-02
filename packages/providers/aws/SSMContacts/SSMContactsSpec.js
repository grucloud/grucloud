import assert from "node:assert";
import { defaultsDeep, get, map, pipe, tap } from "riocuru";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";
import { free } from "../AwsCost.js";

const GROUP = "SSMContacts";
const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });

import { SSMContactsContact } from "./SSMContactsContact.js";
import { SSMContactsContactChannel } from "./SSMContactsContactChannel.js";
import { SSMContactsPlan } from "./SSMContactsPlan.js";

export default pipe(
  () => [
    //
    SSMContactsContact({}),
    SSMContactsContactChannel({}),
    SSMContactsPlan({}),
  ],
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
        cost: free,
      })
    )
  )
);
