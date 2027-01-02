import path from "node:path";
import assert from "node:assert";
import { describe, it } from "node:test";
import { forEach, get, objOf, pipe } from "riocuru";
import { createLives } from "@grucloud/core/Lives.js";
import { createCost } from "../../AwsCost.js";
import {
  EC2SecurityGroupRuleEgress,
  EC2SecurityGroupRuleIngress,
} from "../EC2SecurityGroupRule.js";

const cost = createCost(path.join(import.meta.dirname, ".."));

const config = { providerName: "aws" };

const GroupId = "sg-1";

const http = { IpProtocol: "tcp", FromPort: 80, ToPort: 80 };
const https = { IpProtocol: "tcp", FromPort: 443, ToPort: 443 };
const all = { IpProtocol: "-1" };

const securityGroup = {
  GroupId,
  GroupName: "web",
  IpPermissions: [http, https],
  IpPermissionsEgress: [all, http],
};

const lives = createLives();
lives.addResources({
  groupType: "EC2::SecurityGroup",
  resources: [
    {
      id: GroupId,
      name: "sg::vpc::web",
      providerName: "aws",
      live: securityGroup,
    },
  ],
});

const endpoint = () => ({
  describeSecurityGroups: pipe(
    get("Filters"),
    (filters) =>
      assert.deepStrictEqual(filters, [
        { Name: "group-id", Values: [GroupId] },
      ]),
    () => [securityGroup],
    objOf("SecurityGroups")
  ),
});

const assertDeepEqual = (expected) => (actual) =>
  assert.deepStrictEqual(actual, expected);

const found = (rule) => ({ GroupId, GroupName: "web", ...rule });

const toParams = (rule) => ({
  name: `sg::vpc::web-rule-${rule}`,
  lives,
  config,
  resolvedDependencies: { securityGroup: { live: { GroupId } } },
});

const rules = [
  ["ingress-tcp-80", EC2SecurityGroupRuleIngress, found(http)],
  ["ingress-tcp-443", EC2SecurityGroupRuleIngress, found(https)],
  ["ingress-tcp-22", EC2SecurityGroupRuleIngress, undefined],
  ["egress-tcp-80", EC2SecurityGroupRuleEgress, found(http)],
  ["egress-all", EC2SecurityGroupRuleEgress, found(all)],
  ["egress-tcp-443", EC2SecurityGroupRuleEgress, undefined],
];

describe("EC2SecurityGroupRule getByName", () => {
  pipe(
    rules,
    forEach(([rule, createSpec, expected]) =>
      it(rule, () =>
        pipe(
          rule,
          toParams,
          createSpec({ cost }).getByName({ endpoint, config }),
          assertDeepEqual(expected)
        )
      )
    )
  );
});
