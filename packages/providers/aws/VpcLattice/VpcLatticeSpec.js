import assert from "node:assert";
import { defaultsDeep, get, map, pipe, tap } from "riocuru";

import { compareAws } from "../AwsCommon.js";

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

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

export default pipe(
  () => [
    //
    VpcLatticeAccessLogSubscription({ compare }),
    VpcLatticeAuthPolicy({ compare }),
    VpcLatticeListener({ compare }),
    VpcLatticeRule({ compare }),
    VpcLatticeResourcePolicy({ compare }),
    VpcLatticeService({ compare }),
    VpcLatticeServiceNetwork({ compare }),
    VpcLatticeServiceNetworkServiceAssociation({ compare }),
    VpcLatticeServiceNetworkVpcAssociation({ compare }),
    VpcLatticeTargetGroup({ compare }),
  ],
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
