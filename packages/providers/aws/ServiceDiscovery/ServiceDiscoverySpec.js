import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";
import { compareAws } from "../AwsCommon.js";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ServiceDiscovery.html

import { ServiceDiscoveryHttpNamespace } from "./ServiceDiscoveryHttpNamespace.js";
import { ServiceDiscoveryInstance } from "./ServiceDiscoveryInstance.js";
import { ServiceDiscoveryPrivateDnsNamespace } from "./ServiceDiscoveryPrivateDnsNamespace.js";
import { ServiceDiscoveryPublicDnsNamespace } from "./ServiceDiscoveryPublicDnsNamespace.js";
import { ServiceDiscoveryService } from "./ServiceDiscoveryService.js";

const GROUP = "ServiceDiscovery";

const compare = compareAws({});

export default pipe(
  () => [
    //
    ServiceDiscoveryHttpNamespace({ compare }),
    ServiceDiscoveryInstance({ compare }),
    ServiceDiscoveryPrivateDnsNamespace({ compare }),
    ServiceDiscoveryPublicDnsNamespace({ compare }),
    ServiceDiscoveryService({ compare }),
  ],
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
      })
    )
  )
);
