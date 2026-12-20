import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";
import { createAwsService } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";

import { EMRContainersVirtualCluster } from "./EMRContainersVirtualCluster.js";

const GROUP = "EMRContainers";

const tagsKey = "tags";

const compare = compareAws({ tagsKey, key: "key" });

export default pipe(
  () => [
    //
    EMRContainersVirtualCluster({}),
  ],
  map(
    pipe(
      createAwsService,
      defaultsDeep({
        group: GROUP,
        tagsKey,
        compare: compare({}),
      })
    )
  )
);
