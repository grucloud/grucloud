import assert from "node:assert";
import { describe, it } from "node:test";
import { pipe, tap } from "riocuru";

import { awsResourceTest } from "../../AwsResourceTester.js";

describe("NetworkFirewall", function () {
  it(
    "Firewall",
    pipe(
      () => ({
        groupType: "NetworkFirewall::Firewall",
        livesNotFound: ({ config }) => [
          {
            FirewallArn: `arn:${config.partition}:network-firewall:${
              config.region
            }:${config.accountId()}:firewall/blabla`,
          },
        ],
      }),
      awsResourceTest
    )
  );
  it(
    "LoggingConfiguration",
    pipe(
      () => ({
        groupType: "NetworkFirewall::LoggingConfiguration",
        livesNotFound: ({ config }) => [
          {
            FirewallArn: `arn:${config.partition}:network-firewall:${
              config.region
            }:${config.accountId()}:firewall/blabla`,
            LoggingConfiguration: { LogDestinationConfigs: {} },
          },
        ],
      }),
      awsResourceTest
    )
  );
  it(
    "Policy",
    pipe(
      () => ({
        groupType: "NetworkFirewall::Policy",
        livesNotFound: ({ config }) => [
          {
            FirewallPolicyArn: `arn:${config.partition}:network-firewall:${
              config.region
            }:${config.accountId()}:firewall-policy/blabla`,
          },
        ],
      }),
      awsResourceTest
    )
  );
  it(
    "RuleGroup",
    pipe(
      () => ({
        groupType: "NetworkFirewall::RuleGroup",
        livesNotFound: ({ config }) => [
          {
            RuleGroupArn: `arn:${config.partition}:network-firewall:${
              config.region
            }:${config.accountId()}:stateful-rulegroup/blabla`,
          },
        ],
      }),
      awsResourceTest
    )
  );
});
