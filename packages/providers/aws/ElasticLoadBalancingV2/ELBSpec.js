import assert from "node:assert";
import { defaultsDeep, map, pipe } from "riocuru";
import { compareAws, isOurMinion } from "../AwsCommon.js";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { ElasticLoadBalancingV2LoadBalancer } from "./ELBLoadBalancer.js";

import { ElasticLoadBalancingV2TargetGroup } from "./ELBTargetGroup.js";
import { ElasticLoadBalancingV2TargetGroupAttachments } from "./ELBTargetGroupAttachments.js";
import { ElasticLoadBalancingV2Listener } from "./ELBListener.js";
import { ElasticLoadBalancingV2Rule } from "./ELBRule.js";

const GROUP = "ElasticLoadBalancingV2";

const compare = compareAws({});

export default pipe(
  () => [
    ElasticLoadBalancingV2Listener({ compare }),
    ElasticLoadBalancingV2LoadBalancer({ compare }),
    ElasticLoadBalancingV2Rule({ compare }),
    ElasticLoadBalancingV2TargetGroup({ compare }),
    ElasticLoadBalancingV2TargetGroupAttachments({ compare }),
  ],
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({ group: GROUP, compare: compare({}), isOurMinion })
    )
  )
);
