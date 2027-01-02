import assert from "node:assert";
import { defaultsDeep, get, map, pipe, tap } from "riocuru";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";
import { free } from "../AwsCost.js";
import { CodeStarNotificationsNotificationRule } from "./CodeStarNotificationsNotificationRule.js";

const GROUP = "CodeStarNotifications";
const tagsKey = "Tags";
const compare = compareAws({ tagsKey });

export default pipe(
  () => [
    //
    CodeStarNotificationsNotificationRule({}),
  ],
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        tagsKey,
        compare: compare({}),
        cost: free,
      })
    )
  )
);
