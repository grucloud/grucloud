import assert from "node:assert";
import path from "node:path";
import { all, defaultsDeep, get, map, pipe, tap } from "riocuru";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";
import { compareAws } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";

const GROUP = "OpenSearchServerless";

const tagsKey = "tags";
const compare = compareAws({ tagsKey, key: "key" });
// The VPC endpoints have the prices of EC2.
const cost = createCost(
  import.meta.dirname,
  path.join(import.meta.dirname, "../EC2")
);

import { OpenSearchServerlessAccessPolicy } from "./OpenSearchServerlessAccessPolicy.js";
import { OpenSearchServerlessCollection } from "./OpenSearchServerlessCollection.js";
import { OpenSearchServerlessSecurityConfig } from "./OpenSearchServerlessSecurityConfig.js";
import { OpenSearchServerlessSecurityPolicy } from "./OpenSearchServerlessSecurityPolicy.js";
import { OpenSearchServerlessVpcEndpoint } from "./OpenSearchServerlessVpcEndpoint.js";

export default pipe(
  () => ({ compare, cost }),
  all([
    OpenSearchServerlessAccessPolicy,
    OpenSearchServerlessCollection,
    OpenSearchServerlessSecurityConfig,
    OpenSearchServerlessSecurityPolicy,
    OpenSearchServerlessVpcEndpoint,
  ]),
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
        tagsKey,
      })
    )
  )
);
