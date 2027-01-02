import assert from "node:assert";
import { defaultsDeep, get, map, omit, pipe, tap } from "riocuru";

import { compareAws } from "../AwsCommon.js";
import { free } from "../AwsCost.js";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { IotAuthorizer } from "./IotAuthorizer.js";

const GROUP = "IoT";

const tagsKey = "tags";

const compare = compareAws({ tagsKey, key: "Key" });

export default pipe(
  () => [
    //
    IotAuthorizer({ compare }),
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
