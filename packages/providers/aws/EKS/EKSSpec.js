import assert from "node:assert";
import path from "node:path";
import { all, defaultsDeep, map, pipe } from "riocuru";

import { createCost } from "../AwsCost.js";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";

import { EKSAddon } from "./EKSAddon.js";
import { EKSCluster } from "./EKSCluster.js";
import { EKSFargateProfile } from "./EKSFargateProfile.js";
import { EKSIdentityProviderConfig } from "./EKSIdentityProviderConfig.js";
import { EKSNodeGroup } from "./EKSNodeGroup.js";

const GROUP = "EKS";

// The nodes are instances of EC2, with its volumes.
const cost = createCost(
  import.meta.dirname,
  path.join(import.meta.dirname, "../EC2")
);

const tagsKey = "tags";

const compare = compareAws({ tagsKey });

export default pipe(
  () => ({ compare, cost }),
  all([
    EKSAddon,
    EKSCluster,
    EKSFargateProfile,
    EKSIdentityProviderConfig,
    EKSNodeGroup,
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
