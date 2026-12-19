import assert from "node:assert";
import rubico from "rubico";
const { pipe, map } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { createAwsService } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";

import { EKSAddon } from "./EKSAddon.js";
import { EKSCluster } from "./EKSCluster.js";
import { EKSFargateProfile } from "./EKSFargateProfile.js";
import { EKSIdentityProviderConfig } from "./EKSIdentityProviderConfig.js";
import { EKSNodeGroup } from "./EKSNodeGroup.js";

const GROUP = "EKS";
const tagsKey = "tags";

const compare = compareAws({ tagsKey });

export default pipe([
  () => [
    EKSAddon({ compare }),
    EKSCluster({ compare }),
    EKSFargateProfile({ compare }),
    EKSIdentityProviderConfig({ compare }),
    EKSNodeGroup({ compare }),
  ],
  map(
    pipe([
      createAwsService,
      defaultsDeep({
        group: GROUP,
        tagsKey,
        compare: compare({}),
      }),
    ])
  ),
]);
