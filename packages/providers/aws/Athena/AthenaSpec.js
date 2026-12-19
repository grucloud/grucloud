import assert from "node:assert";
import rubico from "rubico";
const { tap, pipe, map, get } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { createAwsService } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";

const GROUP = "Athena";

const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });

import { AthenaDatabase } from "./AthenaDatabase.js";
import { AthenaDataCatalog } from "./AthenaDataCatalog.js";
import { AthenaNamedQuery } from "./AthenaNamedQuery.js";
import { AthenaPreparedStatement } from "./AthenaPreparedStatement.js";
import { AthenaWorkGroup } from "./AthenaWorkGroup.js";

export default pipe([
  () => [
    //
    AthenaDatabase({ compare }),
    AthenaDataCatalog({ compare }),
    AthenaNamedQuery({ compare }),
    AthenaPreparedStatement({ compare }),
    AthenaWorkGroup({ compare }),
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
