import assert from "node:assert";
import { all, defaultsDeep, map, pipe } from "riocuru";

import { compareAws } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { WorkSpacesDirectory } from "./WorkSpacesDirectory.js";
import { WorkSpacesIpGroup } from "./WorkSpacesIpGroup.js";
import { WorkSpacesWorkspace } from "./WorkSpacesWorkspace.js";

//  https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SQS.html
const GROUP = "WorkSpaces";
const tagsKey = "Tags";

const compare = compareAws({ tagsKey, key: "Key" });
const cost = createCost(import.meta.dirname);

export default pipe(
  () => ({ cost }),
  all([WorkSpacesDirectory, WorkSpacesIpGroup, WorkSpacesWorkspace]),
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
