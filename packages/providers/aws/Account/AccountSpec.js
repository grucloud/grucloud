import assert from "node:assert";
import { defaultsDeep, get, map, pipe, tap } from "riocuru";
import { createAwsService } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";
import { free } from "../AwsCost.js";

const GROUP = "Account";

// No tags for Account
const compare = compareAws({});

import { AccountAlternateAccount } from "./AccountAlternateAccount.js";
import { AccountContactInformation } from "./AccountContactInformation.js";

export default pipe(
  () => [
    //
    AccountAlternateAccount({}),
    AccountContactInformation({}),
  ],
  map(
    pipe(
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
        cost: free,
      })
    )
  )
);
