import assert from "node:assert";
import rubico from "rubico";
const { map, pipe, tap } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { compareAws } from "../AwsCommon.js";

import { createAwsService } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DMS.html

import { DMSCertificate } from "./DMSCertificate.js";
import { DMSEndpoint } from "./DMSEndpoint.js";
import { DMSEventSubscription } from "./DMSEventSubscription.js";
import { DMSReplicationInstance } from "./DMSReplicationInstance.js";
import { DMSReplicationSubnetGroup } from "./DMSReplicationSubnetGroup.js";
import { DMSReplicationTask } from "./DMSReplicationTask.js";

const GROUP = "DMS";

const compare = compareAws({});

export default pipe([
  () => [
    DMSCertificate({}),
    DMSEndpoint({ compare }),
    DMSEventSubscription({}),
    DMSReplicationInstance({}),
    DMSReplicationSubnetGroup({}),
    DMSReplicationTask({}),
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
