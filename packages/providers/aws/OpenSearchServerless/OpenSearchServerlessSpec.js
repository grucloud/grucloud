import assert from "node:assert";
import rubico from "rubico";
const { tap, pipe, map, get } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { createAwsService } from "../AwsService.js";
import { compareAws } from "../AwsCommon.js";

const GROUP = "OpenSearchServerless";

const tagsKey = "tags";
const compare = compareAws({ tagsKey, key: "key" });

import { OpenSearchServerlessAccessPolicy } from "./OpenSearchServerlessAccessPolicy.js";
import { OpenSearchServerlessCollection } from "./OpenSearchServerlessCollection.js";
import { OpenSearchServerlessSecurityConfig } from "./OpenSearchServerlessSecurityConfig.js";
import { OpenSearchServerlessSecurityPolicy } from "./OpenSearchServerlessSecurityPolicy.js";
import { OpenSearchServerlessVpcEndpoint } from "./OpenSearchServerlessVpcEndpoint.js";

export default pipe([
  () => [
    OpenSearchServerlessAccessPolicy({ compare }),
    OpenSearchServerlessCollection({ compare }),
    OpenSearchServerlessSecurityConfig({ compare }),
    OpenSearchServerlessSecurityPolicy({ compare }),
    OpenSearchServerlessVpcEndpoint({ compare }),
  ],
  map(
    pipe([
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
        tagsKey,
      }),
    ])
  ),
]);
