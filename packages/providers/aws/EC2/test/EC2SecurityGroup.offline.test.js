import path from "node:path";
import assert from "node:assert";
import { describe, it } from "node:test";
import vm from "node:vm";
import * as riocuru from "riocuru";
import { createCost } from "../../AwsCost.js";
import { compareAws } from "../../AwsCommon.js";
import { EC2SecurityGroup } from "../EC2SecurityGroup.js";

const cost = createCost(path.join(import.meta.dirname, ".."));

const { all, applyTo, flatten, forEach, get, identity, map, pipe, reverse } =
  riocuru;

const { addCode } = EC2SecurityGroup({ compare: identity, cost });

const lives = [{ id: "arn:cluster", name: "my-cluster" }];

const toLive = ({ name, cluster }) => ({
  name,
  live: { Tags: [{ Key: "aws:eks:cluster-name", Value: cluster }] },
});

const resources = [
  { name: "no-tags", live: {} },
  toLive({ name: "sg-other", cluster: "other-cluster" }),
  toLive({ name: "sg-mine", cluster: "my-cluster" }),
];

// Runs the generated code with the helpers given to createResources
const run = (code) => vm.runInNewContext(`({${code}})`, { ...riocuru });

const assertEqual = (expected) => (actual) =>
  assert.strictEqual(actual, expected);

const securityGroup = EC2SecurityGroup({ compare: compareAws({}), cost });

const group = { GroupName: "web", VpcId: "vpc-1" };

const tcp = {
  IpProtocol: "tcp",
  FromPort: 53,
  ToPort: 53,
  IpRanges: [{ CidrIp: "10.0.0.0/8" }],
};
const udp = { ...tcp, IpProtocol: "udp" };
const ssh = { ...tcp, FromPort: 22, ToPort: 22 };
const otherRange = { ...tcp, IpRanges: [{ CidrIp: "192.168.0.0/16" }] };
const allTraffic = { IpProtocol: "-1", IpRanges: [{ CidrIp: "10.0.0.0/8" }] };

const toRuleResource = (type) => (rule) => ({
  type,
  properties: () => rule,
  dependencies: () => ({ securityGroup: { name: "sg::vpc::web" } }),
});

// Compares the rules on AWS with the ones of the user
const hasRulesDiff = pipe(
  all({
    target: () => group,
    live: ({ live = [], egressLive = [] }) => ({
      ...group,
      IpPermissions: live,
      IpPermissionsEgress: egressLive,
    }),
    lives: () => ({ getByName: () => () => ({ id: "vpc-1" }) }),
    config: () => ({ providerName: "aws" }),
    targetResources: pipe(
      all([
        pipe(
          get("target", []),
          map(toRuleResource("SecurityGroupRuleIngress"))
        ),
        pipe(get("egress", []), map(toRuleResource("SecurityGroupRuleEgress"))),
      ]),
      flatten
    ),
    propertiesDefault: () => ({}),
  }),
  securityGroup.compare,
  get("hasDataDiff")
);

const cases = {
  "different ports": [ssh, tcp],
  "the same port with two protocols": [tcp, udp],
  "a rule without any port": [ssh, tcp, allTraffic],
  "the same port and protocol": [tcp, otherRange],
};

describe("EC2SecurityGroup", () => {
  pipe(
    cases,
    forEach((rules, name) =>
      it(`the order of the rules is not a difference: ${name}`, () =>
        pipe(
          rules,
          all({ live: identity, target: reverse }),
          hasRulesDiff,
          assertEqual(false)
        ))
    )
  );

  it("the order of the egress rules is not a difference", () =>
    pipe(
      { egress: [udp, tcp], egressLive: [tcp, udp] },
      hasRulesDiff,
      assertEqual(false)
    ));

  it("another rule with the same port is a difference", () =>
    pipe(
      { live: [tcp, udp], target: [tcp, otherRange] },
      hasRulesDiff,
      assertEqual(true)
    ));

  it("the generated code finds the security group of the EKS cluster", () =>
    pipe(
      {
        lives,
        resource: { dependencies: [{ type: "Cluster", ids: ["arn:cluster"] }] },
      },
      addCode,
      run,
      get("filterLives"),
      applyTo({ resources }),
      get("name"),
      assertEqual("sg-mine")
    ));

  it("no code is added without an EKS cluster", () =>
    pipe(
      { lives, resource: { dependencies: [] } },
      addCode,
      assertEqual(undefined)
    ));
});
