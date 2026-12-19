import assert from "node:assert";
import rubico from "rubico";
const { pipe, map } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { compareAws } from "../AwsCommon.js";
import { createAwsService } from "../AwsService.js";

import { WorkSpacesDirectory } from "./WorkSpacesDirectory.js";
import { WorkSpacesIpGroup } from "./WorkSpacesIpGroup.js";
import { WorkSpacesWorkspace } from "./WorkSpacesWorkspace.js";

//  https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SQS.html
const GROUP = "WorkSpaces";
const tagsKey = "Tags";

const compare = compareAws({ tagsKey, key: "Key" });

export default pipe([
  () => [
    WorkSpacesDirectory({}),
    WorkSpacesIpGroup({}),
    WorkSpacesWorkspace({}),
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
