import assert from "node:assert";
import path from "node:path";
import { all, defaultsDeep, map, pipe } from "riocuru";

import { createCost } from "../AwsCost.js";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";
import { compareAws } from "../AwsCommon.js";

const GROUP = "OpenSearch";

const compare = compareAws({});

// The VPC endpoints have the prices of EC2.
const cost = createCost(
  import.meta.dirname,
  path.join(import.meta.dirname, "../EC2")
);

import { OpenSearchDomain } from "./OpenSearchDomain.js";
//const { OpenSearchInboundConnectionAccepter } = require("./OpenSearchInboundConnectionAccepter");
import { OpenSearchOutboundConnection } from "./OpenSearchOutboundConnection.js";
import { OpenSearchVpcEndpoint } from "./OpenSearchVpcEndpoint.js";

export default pipe(
  () => ({ compare, cost }),
  all([
    OpenSearchDomain,
    // OpenSearchInboundConnectionAccepter
    OpenSearchOutboundConnection,
    OpenSearchVpcEndpoint,
  ]),
  map(pipe(withReadOnlyFields(import.meta.dirname), createAwsService)),
  map(
    defaultsDeep({
      group: GROUP,
      compare: compare({}),
    })
  )
);
