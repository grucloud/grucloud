import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";
import { compareAws } from "../AwsCommon.js";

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

export default pipe(
  () => [
    DirectConnectBGPPeer({ compare }),
    DirectConnectConnection({ compare }),
    DirectConnectConnectionAssociation({ compare }),
    // DirectConnectConnectionConfirmation({})
    DirectConnectGateway({ compare }),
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
    DirectConnectLag({ compare }),
    DirectConnectMacSecKeyAssociation({ compare }),
    DirectConnectVirtualInterface({ compare }),
  ],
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
