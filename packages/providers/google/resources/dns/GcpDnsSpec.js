import { assign, map, pipe } from "riocuru";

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
  pipe(
    () => [
      {
        type: "ManagedZone",
        Client: GcpDnsManagedZone,
        isOurMinion: GoogleTag.isOurMinion,
        compare: compareDnsManagedZone,
      },
    ],
    map(assign({ group: () => GROUP }))
  )();
