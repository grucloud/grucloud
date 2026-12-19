import assert from "node:assert";
import rubico from "rubico";
const { pipe, map, tap } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { createAwsService } from "../AwsService.js";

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

export default pipe([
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
    pipe([
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compareNetworkManager({}),
      }),
    ])
  ),
]);
