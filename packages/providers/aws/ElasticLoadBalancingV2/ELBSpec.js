import assert from "node:assert";
import { all, defaultsDeep, map, pipe } from "riocuru";
import { createCost } from "../AwsCost.js";
import { compareAws, isOurMinion } from "../AwsCommon.js";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { ElasticLoadBalancingV2LoadBalancer } from "./ELBLoadBalancer.js";

import { ElasticLoadBalancingV2TargetGroup } from "./ELBTargetGroup.js";
import { ElasticLoadBalancingV2TargetGroupAttachments } from "./ELBTargetGroupAttachments.js";
import { ElasticLoadBalancingV2Listener } from "./ELBListener.js";
import { ElasticLoadBalancingV2Rule } from "./ELBRule.js";

const GROUP = "ElasticLoadBalancingV2";

const cost = createCost(import.meta.dirname);

const compare = compareAws({});

export default pipe(
  () => ({ compare, cost }),
  all([
    ElasticLoadBalancingV2Listener,
    ElasticLoadBalancingV2LoadBalancer,
    ElasticLoadBalancingV2Rule,
    ElasticLoadBalancingV2TargetGroup,
    ElasticLoadBalancingV2TargetGroupAttachments,
  ]),
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({ group: GROUP, compare: compare({}), isOurMinion })
    )
  )
);
