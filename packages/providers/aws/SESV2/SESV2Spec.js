import assert from "node:assert";
import { all, defaultsDeep, get, map, pipe } from "riocuru";

import { compareAws } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

const GROUP = "SESV2";

const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });
const cost = createCost(import.meta.dirname);

import { SESV2ConfigurationSet } from "./SESV2ConfigurationSet.js";
import { SESV2ConfigurationSetEventDestination } from "./SESV2ConfigurationSetEventDestination.js";
import { SESV2ContactList } from "./SESV2ContactList.js";
import { SESV2DedicatedIp } from "./SESV2DedicatedIp.js";
import { SESV2DedicatedIpPool } from "./SESV2DedicatedIpPool.js";
import { SESV2EmailIdentity } from "./SESV2EmailIdentity.js";
import { SESV2EmailTemplate } from "./SESV2EmailTemplate.js";

export default pipe(
  () => ({ compare, cost }),
  all([
    SESV2ConfigurationSet,
    SESV2ConfigurationSetEventDestination,
    SESV2ContactList,
    SESV2DedicatedIpPool,
    SESV2DedicatedIp,
    SESV2EmailIdentity,
    SESV2EmailTemplate,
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
