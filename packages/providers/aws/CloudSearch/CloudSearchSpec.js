import assert from "node:assert";
import { defaultsDeep, get, map, pipe, tap } from "riocuru";
import { createAwsService } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";

// CloudSearch seems to be in maintenance mode

const GROUP = "CloudSearch";
const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });

//const { CloudSearchDomain} = require("./CloudSearchDomain");

export default pipe(
  () => [
    //
    //CloudSearchDomain({}),
  ],
  map(
    pipe(
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
      })
    )
  )
);
