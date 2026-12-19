import assert from "node:assert";
import rubico from "rubico";
const { tap, pipe, map, get } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { createAwsService } from "../AwsService.js";
import { compareAws } from "../AwsCommon.js";

const GROUP = "OpenSearch";

const compare = compareAws({});

import { OpenSearchDomain } from "./OpenSearchDomain.js";
//const { OpenSearchInboundConnectionAccepter } = require("./OpenSearchInboundConnectionAccepter");
import { OpenSearchOutboundConnection } from "./OpenSearchOutboundConnection.js";
import { OpenSearchVpcEndpoint } from "./OpenSearchVpcEndpoint.js";

export default pipe([
  () => [
    OpenSearchDomain({ compare }),
    // OpenSearchInboundConnectionAccepter({})
    OpenSearchOutboundConnection({}),
    OpenSearchVpcEndpoint({ compare }),
  ],
  map(createAwsService),
  map(
    defaultsDeep({
      group: GROUP,
      compare: compare({}),
    })
  ),
]);
