import assert from "node:assert";
import { defaultsDeep, get, map, pipe, tap } from "riocuru";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";
import { free } from "../AwsCost.js";

const GROUP = "Athena";

const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });

import { AthenaDatabase } from "./AthenaDatabase.js";
import { AthenaDataCatalog } from "./AthenaDataCatalog.js";
import { AthenaNamedQuery } from "./AthenaNamedQuery.js";
import { AthenaPreparedStatement } from "./AthenaPreparedStatement.js";
import { AthenaWorkGroup } from "./AthenaWorkGroup.js";

export default pipe(
  () => [
    //
    AthenaDatabase({ compare }),
    AthenaDataCatalog({ compare }),
    AthenaNamedQuery({ compare }),
    AthenaPreparedStatement({ compare }),
    AthenaWorkGroup({ compare }),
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
