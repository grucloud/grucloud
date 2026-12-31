import assert from "node:assert";
import { defaultsDeep, get, map, pipe, tap } from "riocuru";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";
import { compareAws } from "../AwsCommon.js";

const GROUP = "OpenSearchServerless";

const tagsKey = "tags";
const compare = compareAws({ tagsKey, key: "key" });

import { OpenSearchServerlessAccessPolicy } from "./OpenSearchServerlessAccessPolicy.js";
import { OpenSearchServerlessCollection } from "./OpenSearchServerlessCollection.js";
import { OpenSearchServerlessSecurityConfig } from "./OpenSearchServerlessSecurityConfig.js";
import { OpenSearchServerlessSecurityPolicy } from "./OpenSearchServerlessSecurityPolicy.js";
import { OpenSearchServerlessVpcEndpoint } from "./OpenSearchServerlessVpcEndpoint.js";

export default pipe(
  () => [
    OpenSearchServerlessAccessPolicy({ compare }),
    OpenSearchServerlessCollection({ compare }),
    OpenSearchServerlessSecurityConfig({ compare }),
    OpenSearchServerlessSecurityPolicy({ compare }),
    OpenSearchServerlessVpcEndpoint({ compare }),
  ],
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
