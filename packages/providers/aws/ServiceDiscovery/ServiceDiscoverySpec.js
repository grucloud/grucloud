import path from "node:path";
import { all, defaultsDeep, map, pipe } from "riocuru";
import { compareAws } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ServiceDiscovery.html

import { ServiceDiscoveryHttpNamespace } from "./ServiceDiscoveryHttpNamespace.js";
import { ServiceDiscoveryInstance } from "./ServiceDiscoveryInstance.js";
import { ServiceDiscoveryPrivateDnsNamespace } from "./ServiceDiscoveryPrivateDnsNamespace.js";
import { ServiceDiscoveryPublicDnsNamespace } from "./ServiceDiscoveryPublicDnsNamespace.js";
import { ServiceDiscoveryService } from "./ServiceDiscoveryService.js";

const GROUP = "ServiceDiscovery";

const compare = compareAws({});
const cost = createCost(
  import.meta.dirname,
  path.join(import.meta.dirname, "../Route53")
);

export default pipe(
  () => ({ compare, cost }),
  all([
    //
    ServiceDiscoveryHttpNamespace,
    ServiceDiscoveryInstance,
    ServiceDiscoveryPrivateDnsNamespace,
    ServiceDiscoveryPublicDnsNamespace,
    ServiceDiscoveryService,
  ]),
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
