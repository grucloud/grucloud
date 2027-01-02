import assert from "node:assert";
import { buildTags } from "../AwsCommon.js";
import {
  defaultsDeep,
  eq,
  find,
  get,
  isEmpty,
  pick,
  pipe,
  tap,
  unless,
} from "riocuru";

import { getField } from "@grucloud/core/ProviderCommon.js";
import { getByNameCore } from "@grucloud/core/Common.js";

import { Tagger } from "./Route53ResolverCommon.js";

const pickId = pipe(
  tap(({ FirewallRuleGroupAssociationId }) => {
    assert(FirewallRuleGroupAssociationId);
  }),
  pick(["FirewallRuleGroupAssociationId"])
);

const toFirewallRuleGroupAssociationId = ({ Id, ...other }) => ({
  FirewallRuleGroupAssociationId: Id,
  ...other,
});

const buildArn = () =>
  pipe(
    get("Arn"),
    tap((arn) => {
      assert(arn);
    })
  );

const decorate = ({ endpoint }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
    }),
    toFirewallRuleGroupAssociationId
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53Resolver.html
export const Route53ResolverFirewallRuleGroupAssociation = ({ cost }) => ({
  type: "FirewallRuleGroupAssociation",
  cost: cost.free,
  package: "route53resolver",
  client: "Route53Resolver",
  propertiesDefault: {},
  omitProperties: [
    "FirewallRuleGroupAssociationId",
    "FirewallDomainListId",
    "FirewallRuleGroupId",
    "Status",
    "StatusMessage",
    "CreatorRequestId",
    "CreationTime",
    "ModificationTime",
  ],
  inferName: () => get("Name"),
  findName: () => get("Name"),
  findId: () =>
    pipe(
      get("FirewallRuleGroupAssociationId"),
      tap((id) => {
        assert(id);
      })
    ),
  ignoreErrorCodes: ["ResourceNotFoundException"],
  dependencies: {
    firewallRuleGroup: {
      type: "FirewallRuleGroup",
      group: "Route53Resolver",
      dependencyId: ({ lives, config }) =>
        pipe(
          get("FirewallRuleGroupId"),
          tap((FirewallRuleGroupId) => {
            assert(FirewallRuleGroupId);
          })
        ),
    },
    vpc: {
      type: "Vpc",
      group: "EC2",
      dependencyId: ({ lives, config }) =>
        pipe(
          get("VpcId"),
          tap((VpcId) => {
            assert(VpcId);
          })
        ),
    },
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53Resolver.html#listFirewallRules-property
  getById:
    ({ endpoint, config }) =>
    ({ lives }) =>
    (live) =>
      pipe(
        tap(() => {
          assert(live.FirewallRuleGroupId);
          assert(live.VpcId);
        }),
        () => live,
        pick(["FirewallRuleGroupId", "VpcId"]),
        endpoint().listFirewallRuleGroupAssociations,
        get("FirewallRuleGroupAssociations"),
        find(eq(get("Id"), live.FirewallRuleGroupAssociationId)),
        unless(isEmpty, decorate({ endpoint }))
      )(),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53Resolver.html#listFirewallRuleGroupAssociations-property
  getList: {
    method: "listFirewallRuleGroupAssociations",
    getParam: "FirewallRuleGroupAssociations",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53Resolver.html#associateFirewallRuleGroup-property
  create: {
    method: "associateFirewallRuleGroup",
    pickCreated: ({ payload }) => pipe(get("FirewallRuleGroupAssociation")),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53Resolver.html#updateFirewallRuleGroupAssociation-property
  update: {
    method: "updateFirewallRuleGroupAssociation",
    filterParams: ({ payload, diff, live }) =>
      pipe(() => payload, defaultsDeep(pickId(live)))(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53Resolver.html#deleteFirewallRule-property
  destroy: {
    method: "disassociateFirewallRuleGroup",
    pickId,
  },
  getByName: getByNameCore,
  tagger: pipe(
    ({ config }) => ({
      buildArn: buildArn({ config }),
    }),
    Tagger
  ),
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    dependencies: { firewallRuleGroup, vpc },
    config,
  }) =>
    pipe(
      tap((params) => {
        assert(firewallRuleGroup);
        assert(vpc);
      }),
      () => otherProps,
      defaultsDeep({
        FirewallRuleGroupId: getField(firewallRuleGroup, "FirewallRuleGroupId"),
        VpcId: getField(vpc, "VpcId"),
        Tags: buildTags({ name, config, namespace, UserTags: Tags }),
      })
    )(),
});
