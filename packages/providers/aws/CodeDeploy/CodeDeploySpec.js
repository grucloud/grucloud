import assert from "node:assert";
import rubico from "rubico";
const { tap, pipe, map } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { createAwsService } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";
import { CodeDeployApplication } from "./CodeDeployApplication.js";
import { CodeDeployDeploymentConfig } from "./CodeDeployDeploymentConfig.js";
import { CodeDeployDeploymentGroup } from "./CodeDeployDeploymentGroup.js";

const GROUP = "CodeDeploy";
const tagsKey = "tags";
const compare = compareAws({
  tagsKey,
  key: "Key",
});

export default pipe([
  () => [
    //
    CodeDeployApplication({ compare }),
    CodeDeployDeploymentConfig({}),
    CodeDeployDeploymentGroup({ compare }),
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
