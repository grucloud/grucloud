import assert from "node:assert";
import { all, defaultsDeep, map, pipe } from "riocuru";

import { isOurMinion, compareAws } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { Route53ResolverConfig } from "./Route53ResolverConfig.js";
import { Route53ResolverDnssecConfig } from "./Route53ResolverDnssecConfig.js";

import { Route53ResolverEndpoint } from "./Route53ResolverEndpoint.js";
import { Route53ResolverFirewallConfig } from "./Route53ResolverFirewallConfig.js";
import { Route53ResolverFirewallDomainList } from "./Route53ResolverFirewallDomainList.js";

import { Route53ResolverFirewallRule } from "./Route53ResolverFirewallRule.js";
import { Route53ResolverFirewallRuleGroup } from "./Route53ResolverFirewallRuleGroup.js";
import { Route53ResolverFirewallRuleGroupAssociation } from "./Route53ResolverFirewallRuleGroupAssociation.js";
import { Route53ResolverQueryLogConfig } from "./Route53ResolverQueryLogConfig.js";
import { Route53ResolverQueryLogConfigAssociation } from "./Route53ResolverQueryLogConfigAssociation.js";

import { Route53ResolverRule } from "./Route53ResolverRule.js";
import { Route53ResolverRuleAssociation } from "./Route53ResolverRuleAssociation.js";

const GROUP = "Route53Resolver";

const compareRoute53Resolver = compareAws({});
const cost = createCost(import.meta.dirname);

export default pipe(
  () => ({ cost }),
  all([
    Route53ResolverConfig,
    Route53ResolverDnssecConfig,
    Route53ResolverEndpoint,
    Route53ResolverFirewallConfig,
    Route53ResolverFirewallDomainList,
    Route53ResolverFirewallRule,
    Route53ResolverFirewallRuleGroup,
    Route53ResolverFirewallRuleGroupAssociation,
    Route53ResolverQueryLogConfig,
    Route53ResolverQueryLogConfigAssociation,
    Route53ResolverRule,
    Route53ResolverRuleAssociation,
  ]),
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        isOurMinion,
        compare: compareRoute53Resolver({}),
      })
    )
  )
);
