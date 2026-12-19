import rubico from "rubico";
const { pipe, assign, map } = rubico;
import assert from "node:assert";

import * as GoogleTag from "../../GoogleTag.js";
import Logger from "@grucloud/core/logger.js";
const logger = Logger({ prefix: "GcpDnsSpec" });

const GROUP = "dns";

import {
  GcpDnsManagedZone,
  compareDnsManagedZone,
} from "./GcpDnsManagedZone.js";

//const { GcpDomain, compareDomain } = require("./GcpDomain");

export default () =>
  map(assign({ group: () => GROUP }))([
    {
      type: "ManagedZone",
      Client: GcpDnsManagedZone,
      isOurMinion: GoogleTag.isOurMinion,
      compare: compareDnsManagedZone,
    },
  ]);
