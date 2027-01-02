import assert from "node:assert";
import { all, defaultsDeep, map, pipe, tap } from "riocuru";
import { compareAws } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DirectConnect.html

import { DirectConnectBGPPeer } from "./DirectConnectBGPPeer.js";
import { DirectConnectConnection } from "./DirectConnectConnection.js";
import { DirectConnectConnectionAssociation } from "./DirectConnectConnectionAssociation.js";
//const { DirectConnectConnectionConfirmation } = require("./DirectConnectConnectionConfirmation");
import { DirectConnectGateway } from "./DirectConnectGateway.js";
//const { DirectConnectGatewayAssociation } = require("./DirectConnectGatewayAssociation");
//const { DirectConnectGatewayAssociationProposal } = require("./DirectConnectGatewayAssociationProposal");
//const { DirectConnectHostedConnection } = require("./DirectConnectHostedConnection");
//const { DirectConnectHostedPrivateVirtualInterface } = require("./DirectConnectHostedPrivateVirtualInterface");
//const { DirectConnectHostedPrivateVirtualInterfaceAccepter } = require("./DirectConnectHostedPrivateVirtualInterfaceAccepter");
//const { DirectConnectHostedPublicVirtualInterface } = require("./DirectConnectHostedPublicVirtualInterface");
//const { DirectConnectHostedPublicVirtualInterfaceAccepter } = require("./DirectConnectHostedPublicVirtualInterfaceAccepter");
//const { DirectConnectHostedTransitVirtualInterface } = require("./DirectConnectHostedTransitVirtualInterface");
//const { DirectConnectHostedTransitVirtualInterfaceAccepter } = require("./DirectConnectHostedTransitVirtualInterfaceAccepter");
import { DirectConnectLag } from "./DirectConnectLag.js";
import { DirectConnectMacSecKeyAssociation } from "./DirectConnectMacSecKeyAssociation.js";

import { DirectConnectVirtualInterface } from "./DirectConnectVirtualInterface.js";

const GROUP = "DirectConnect";
const tagsKey = "tags";
const compare = compareAws({ tagsKey, key: "key" });
const cost = createCost(import.meta.dirname);

export default pipe(
  () => ({ compare, cost }),
  all([
    DirectConnectBGPPeer,
    DirectConnectConnection,
    DirectConnectConnectionAssociation,
    // DirectConnectConnectionConfirmation({})
    DirectConnectGateway,
    // DirectConnectGatewayAssociation({})
    // DirectConnectGatewayConfirmation({})
    // DirectConnectGatewayAssociationProposal({})
    // DirectConnectHostedConnection({})
    // DirectConnectHostedPrivateVirtualInterface({})
    // DirectConnectHostedPrivateVirtualInterfaceAccepter({})
    // DirectConnectHostedPublicVirtualInterface({})
    // DirectConnectHostedPublicVirtualInterfaceAccepter({})
    // DirectConnectHostedTransitVirtualInterface({})
    // DirectConnectHostedTransitVirtualInterfaceAccepter({})
    DirectConnectLag,
    DirectConnectMacSecKeyAssociation,
    DirectConnectVirtualInterface,
  ]),
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        tagsKey,
        compare: compare({}),
      })
    )
  )
);
