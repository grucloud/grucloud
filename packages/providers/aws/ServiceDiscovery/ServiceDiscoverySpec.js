import assert from "node:assert";
import rubico from "rubico";
const { map, pipe, tap } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { compareAws } from "../AwsCommon.js";

import { createAwsService } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ServiceDiscovery.html

import { ServiceDiscoveryHttpNamespace } from "./ServiceDiscoveryHttpNamespace.js";
import { ServiceDiscoveryInstance } from "./ServiceDiscoveryInstance.js";
import { ServiceDiscoveryPrivateDnsNamespace } from "./ServiceDiscoveryPrivateDnsNamespace.js";
import { ServiceDiscoveryPublicDnsNamespace } from "./ServiceDiscoveryPublicDnsNamespace.js";
import { ServiceDiscoveryService } from "./ServiceDiscoveryService.js";

const GROUP = "ServiceDiscovery";

const compare = compareAws({});

export default pipe([
  () => [
    //
    ServiceDiscoveryHttpNamespace({ compare }),
    ServiceDiscoveryInstance({ compare }),
    ServiceDiscoveryPrivateDnsNamespace({ compare }),
    ServiceDiscoveryPublicDnsNamespace({ compare }),
    ServiceDiscoveryService({ compare }),
  ],
  map(
    pipe([
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
      }),
    ])
  ),
]);
