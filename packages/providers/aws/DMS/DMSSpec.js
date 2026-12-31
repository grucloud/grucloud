import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";
import { compareAws } from "../AwsCommon.js";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DMS.html

import { DMSCertificate } from "./DMSCertificate.js";
import { DMSEndpoint } from "./DMSEndpoint.js";
import { DMSEventSubscription } from "./DMSEventSubscription.js";
import { DMSReplicationInstance } from "./DMSReplicationInstance.js";
import { DMSReplicationSubnetGroup } from "./DMSReplicationSubnetGroup.js";
import { DMSReplicationTask } from "./DMSReplicationTask.js";

const GROUP = "DMS";

const compare = compareAws({});

export default pipe(
  () => [
    DMSCertificate({}),
    DMSEndpoint({ compare }),
    DMSEventSubscription({}),
    DMSReplicationInstance({}),
    DMSReplicationSubnetGroup({}),
    DMSReplicationTask({}),
  ],
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
      })
    )
  )
);
