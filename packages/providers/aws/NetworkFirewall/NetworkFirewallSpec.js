import assert from "node:assert";
import { all, defaultsDeep, map, pipe } from "riocuru";

import { compareAws } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { Firewall } from "./Firewall.js";
import { FirewallPolicy } from "./FirewallPolicy.js";
import { FirewallRuleGroup } from "./FirewallRuleGroup.js";
import { FirewallLoggingConfiguration } from "./FirewallLoggingConfiguration.js";

const GROUP = "NetworkFirewall";
const compare = compareAws({});
const cost = createCost(import.meta.dirname);

export default pipe(
  () => ({ compare, cost }),
  all([
    Firewall,
    FirewallLoggingConfiguration,
    FirewallPolicy,
    FirewallRuleGroup,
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
