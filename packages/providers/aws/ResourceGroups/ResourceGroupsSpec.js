import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";
import { compareAws } from "../AwsCommon.js";

import { createAwsService } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ResourceGroups.html

import { ResourceGroupsGroup } from "./ResourceGroupsGroup.js";

const GROUP = "ResourceGroups";

const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });

export default pipe(
  () => [
    //
    ResourceGroupsGroup({}),
  ],
  map(createAwsService),
  map(
    defaultsDeep({
      group: GROUP,
      tagsKey,
      compare: compare({}),
    })
  )
);
