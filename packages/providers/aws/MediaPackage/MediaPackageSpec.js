import assert from "node:assert";
import { defaultsDeep, get, map, pipe, tap } from "riocuru";

import { compareAws } from "../AwsCommon.js";
import { free } from "../AwsCost.js";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

const GROUP = "MediaPackage";

const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });

import { MediaPackageChannel } from "./MediaPackageChannel.js";
import { MediaPackageOriginEndpoint } from "./MediaPackageOriginEndpoint.js";

export default pipe(
  () => [
    //
    MediaPackageChannel({}),
    MediaPackageOriginEndpoint({}),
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
