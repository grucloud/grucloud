import assert from "node:assert";
import { all, defaultsDeep, get, map, pipe } from "riocuru";

import { compareAws } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";

import { VpcLatticeAccessLogSubscription } from "./VpcLatticeAccessLogSubscription.js";

import { VpcLatticeAuthPolicy } from "./VpcLatticeAuthPolicy.js";
import { VpcLatticeListener } from "./VpcLatticeListener.js";
import { VpcLatticeResourcePolicy } from "./VpcLatticeResourcePolicy.js";
import { VpcLatticeRule } from "./VpcLatticeRule.js";
import { VpcLatticeService } from "./VpcLatticeService.js";
import { VpcLatticeServiceNetwork } from "./VpcLatticeServiceNetwork.js";
import { VpcLatticeServiceNetworkServiceAssociation } from "./VpcLatticeServiceNetworkServiceAssociation.js";
import { VpcLatticeServiceNetworkVpcAssociation } from "./VpcLatticeServiceNetworkVpcAssociation.js";
import { VpcLatticeTargetGroup } from "./VpcLatticeTargetGroup.js";

const GROUP = "VpcLattice";

const tagsKey = "tags";
const compare = compareAws({ tagsKey, key: "key" });
const cost = createCost(import.meta.dirname);

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

export default pipe(
  () => ({ compare, cost }),
  all([
    //
    VpcLatticeAccessLogSubscription,
    VpcLatticeAuthPolicy,
    VpcLatticeListener,
    VpcLatticeRule,
    VpcLatticeResourcePolicy,
    VpcLatticeService,
    VpcLatticeServiceNetwork,
    VpcLatticeServiceNetworkServiceAssociation,
    VpcLatticeServiceNetworkVpcAssociation,
    VpcLatticeTargetGroup,
  ]),
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        tagsKey,
        compare: compare({}),
      })
    )
  )
);
