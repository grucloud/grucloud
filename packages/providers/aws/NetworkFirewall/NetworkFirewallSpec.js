import assert from "node:assert";
import rubico from "rubico";
const { pipe, map, tap } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { compareAws } from "../AwsCommon.js";
import { createAwsService } from "../AwsService.js";

import { Firewall } from "./Firewall.js";
import { FirewallPolicy } from "./FirewallPolicy.js";
import { FirewallRuleGroup } from "./FirewallRuleGroup.js";
import { FirewallLoggingConfiguration } from "./FirewallLoggingConfiguration.js";

const GROUP = "NetworkFirewall";
const compare = compareAws({});

export default pipe([
  () => [
    Firewall({ compare }),
    FirewallLoggingConfiguration({ compare }),
    FirewallPolicy({ compare }),
    FirewallRuleGroup({ compare }),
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
