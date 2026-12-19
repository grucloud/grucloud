import assert from "node:assert";
import rubico from "rubico";
const { tap, pipe, map, get } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { compareAws } from "../AwsCommon.js";
import { createAwsService } from "../AwsService.js";

const GROUP = "LakeFormation";

const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });

import { LakeFormationDataLakeSettings } from "./LakeFormationDataLakeSettings.js";
import { LakeFormationLFTag } from "./LakeFormationLFTag.js";
import { LakeFormationResource } from "./LakeFormationResource.js";
import { LakeFormationResourceLFTags } from "./LakeFormationResourceLFTags.js";

export default pipe([
  () => [
    LakeFormationDataLakeSettings({}),
    LakeFormationLFTag({}),
    LakeFormationResource({}),
    LakeFormationResourceLFTags({}),
  ],
  map(
    pipe([
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
        tagsKey,
      }),
    ])
  ),
]);
