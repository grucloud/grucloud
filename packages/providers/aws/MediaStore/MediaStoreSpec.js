import assert from "node:assert";
import { defaultsDeep, get, map, pipe, tap } from "riocuru";

import { compareAws } from "../AwsCommon.js";
import { free } from "../AwsCost.js";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

const GROUP = "MediaStore";

const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });

import { MediaStoreContainer } from "./MediaStoreContainer.js";

export default pipe(
  () => [
    //
    MediaStoreContainer({}),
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
