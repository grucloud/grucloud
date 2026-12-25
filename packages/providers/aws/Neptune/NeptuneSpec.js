import assert from "node:assert";
import { defaultsDeep, get, map, pipe, tap } from "riocuru";

import { compareAws } from "../AwsCommon.js";

const GROUP = "Neptune";

const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });

//const { ReportDefinition } = require("./CURReportDefinition");

export default pipe(
  () => [
    // {
    //   type: "ReportDefinition",
    //   Client: CURReportDefinition,
    //   propertiesDefault: {},
    //   omitProperties: [],
    //   inferName: () => get("ReportName"),
    // },
  ],
  map(
    defaultsDeep({
      group: GROUP,
      compare: compare({}),
      tagsKey,
    })
  )
);
