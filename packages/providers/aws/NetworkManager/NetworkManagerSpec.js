import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";

import { NetworkManagerGlobalNetwork } from "./NetworkManagerGlobalNetwork.js";
import { NetworkManagerCoreNetwork } from "./NetworkManagerCoreNetwork.js";
import { NetworkManagerTransitGatewayRegistration } from "./NetworkManagerTransitGatewayRegistration.js";
import { NetworkManagerSite } from "./NetworkManagerSite.js";
import { NetworkManagerSiteToSiteVpnAttachment } from "./NetworkManagerSiteToSiteVpnAttachment.js";

import { NetworkManagerDevice } from "./NetworkManagerDevice.js";
import { NetworkManagerLink } from "./NetworkManagerLink.js";
import { NetworkManagerVpcAttachment } from "./NetworkManagerVpcAttachment.js";

const GROUP = "NetworkManager";
const compareNetworkManager = compareAws({});

export default pipe(
  () => [
    NetworkManagerCoreNetwork({}),
    NetworkManagerDevice({}),
    NetworkManagerGlobalNetwork({}),
    NetworkManagerLink({}),
    NetworkManagerSite({}),
    NetworkManagerSiteToSiteVpnAttachment({}),
    NetworkManagerTransitGatewayRegistration({}),
    NetworkManagerVpcAttachment({}),
  ],
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compareNetworkManager({}),
      })
    )
  )
);
