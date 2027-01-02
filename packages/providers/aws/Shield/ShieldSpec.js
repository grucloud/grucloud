import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";
import { compareAws } from "../AwsCommon.js";
import { free } from "../AwsCost.js";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Shield.html

import { ShieldProtection } from "./ShieldProtection.js";
import { ShieldProtectionGroup } from "./ShieldProtectionGroup.js";
import { ShieldProtectionHealthCheckAssociation } from "./ShieldProtectionHealthCheckAssociation.js";

const GROUP = "Shield";

const compare = compareAws({});

export default pipe(
  () => [
    ShieldProtection({}),
    ShieldProtectionGroup({}),
    ShieldProtectionHealthCheckAssociation({}),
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
