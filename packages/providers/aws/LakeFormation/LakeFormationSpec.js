import assert from "node:assert";
import { defaultsDeep, get, map, pipe, tap } from "riocuru";

import { compareAws } from "../AwsCommon.js";
import { free } from "../AwsCost.js";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

const GROUP = "LakeFormation";

const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });

import { LakeFormationDataLakeSettings } from "./LakeFormationDataLakeSettings.js";
import { LakeFormationLFTag } from "./LakeFormationLFTag.js";
import { LakeFormationResource } from "./LakeFormationResource.js";
import { LakeFormationResourceLFTags } from "./LakeFormationResourceLFTags.js";

export default pipe(
  () => [
    LakeFormationDataLakeSettings({}),
    LakeFormationLFTag({}),
    LakeFormationResource({}),
    LakeFormationResourceLFTags({}),
  ],
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
        cost: free,
        tagsKey,
      })
    )
  )
);
