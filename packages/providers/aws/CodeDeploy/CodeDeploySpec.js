import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";
import { free } from "../AwsCost.js";
import { CodeDeployApplication } from "./CodeDeployApplication.js";
import { CodeDeployDeploymentConfig } from "./CodeDeployDeploymentConfig.js";
import { CodeDeployDeploymentGroup } from "./CodeDeployDeploymentGroup.js";

const GROUP = "CodeDeploy";
const tagsKey = "tags";
const compare = compareAws({
  tagsKey,
  key: "Key",
});

export default pipe(
  () => [
    //
    CodeDeployApplication({ compare }),
    CodeDeployDeploymentConfig({}),
    CodeDeployDeploymentGroup({ compare }),
  ],
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        tagsKey,
        compare: compare({}),
        cost: free,
      })
    )
  )
);
