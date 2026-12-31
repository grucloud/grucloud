import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";

import { compareAws } from "../AwsCommon.js";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { Firewall } from "./Firewall.js";
import { FirewallPolicy } from "./FirewallPolicy.js";
import { FirewallRuleGroup } from "./FirewallRuleGroup.js";
import { FirewallLoggingConfiguration } from "./FirewallLoggingConfiguration.js";

const GROUP = "NetworkFirewall";
const compare = compareAws({});

export default pipe(
  () => [
    Firewall({ compare }),
    FirewallLoggingConfiguration({ compare }),
    FirewallPolicy({ compare }),
    FirewallRuleGroup({ compare }),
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
