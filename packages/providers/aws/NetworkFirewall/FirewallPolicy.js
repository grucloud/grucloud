import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, pick, assign, map } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, pluck } = rubicoX;
import { getByNameCore } from "@grucloud/core/Common.js";
import { replaceWithName } from "@grucloud/core/Common.js";

import { buildTags } from "../AwsCommon.js";
import {
  tagResource,
  untagResource,
  omitEncryptionConfiguration,
} from "./NetworkFirewallCommon.js";

const pickId = pipe([pick(["FirewallPolicyArn"])]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/NetworkFirewallPolicy.html
export const FirewallPolicy = ({ compare }) => ({
  type: "Policy",
  package: "network-firewall",
  client: "NetworkFirewall",
  findName: () => pipe([get("FirewallPolicyName")]),
  findId: () => pipe([get("FirewallPolicyArn")]),
  ignoreErrorCodes: [
    "ResourceNotFoundException",
    "InvalidFirewallPolicyID.NotFound",
  ],
  inferName: () => pipe([get("FirewallPolicyName")]),
  compare: compare({
    filterLive: () => pipe([omitEncryptionConfiguration]),
  }),
  omitProperties: [
    "ConsumedStatefulRuleCapacity",
    "ConsumedStatelessRuleCapacity",
    "FirewallPolicyArn",
    "FirewallPolicyId",
    "FirewallPolicyStatus",
    "LastModifiedTime",
    "NumberOfAssociations",
  ],
  filterLive: ({ lives, providerConfig }) =>
    pipe([
      omitEncryptionConfiguration,
      assign({
        FirewallPolicy: pipe([
          get("FirewallPolicy"),
          assign({
            StatefulRuleGroupReferences: pipe([
              get("StatefulRuleGroupReferences"),
              map(
                pipe([
                  assign({
                    ResourceArn: pipe([
                      get("ResourceArn"),
                      replaceWithName({
                        groupType: "NetworkFirewall::RuleGroup",
                        path: "id",
                        providerConfig,
                        lives,
                      }),
                    ]),
                  }),
                ])
              ),
            ]),
            StatelessRuleGroupReferences: pipe([
              get("StatelessRuleGroupReferences"),
              map(
                pipe([
                  assign({
                    ResourceArn: pipe([
                      get("ResourceArn"),
                      replaceWithName({
                        groupType: "NetworkFirewall::RuleGroup",
                        path: "id",
                        providerConfig,
                        lives,
                      }),
                    ]),
                  }),
                ])
              ),
            ]),
          }),
        ]),
      }),
    ]),
  dependencies: {
    kmsKey: {
      type: "Key",
      group: "KMS",
      dependencyId: ({ lives, config }) => get("EncryptionConfiguration.KeyId"),
    },
    ruleGroups: {
      type: "RuleGroup",
      group: "NetworkFirewall",
      list: true,
      dependencyIds: ({ lives, config }) =>
        pipe([
          get("FirewallPolicy"),
          ({
            StatefulRuleGroupReferences = [],
            StatelessRuleGroupReferences = [],
          }) => [
            ...StatefulRuleGroupReferences,
            ...StatelessRuleGroupReferences,
          ],
          pluck("ResourceArn"),
        ]),
    },
  },
  getById: {
    method: "describeFirewallPolicy",
    decorate:
      ({ endpoint, live }) =>
      ({ FirewallPolicy, FirewallPolicyResponse }) =>
        pipe([
          () => ({ FirewallPolicy, ...FirewallPolicyResponse }),
          tap((params) => {
            assert(true);
          }),
        ])(),
    pickId,
  },
  getList: {
    method: "listFirewallPolicies",
    getParam: "FirewallPolicies",
    decorate: ({ endpoint, getById }) =>
      pipe([({ Arn }) => ({ FirewallPolicyArn: Arn }), getById]),
  },
  create: {
    method: "createFirewallPolicy",
    pickCreated: ({ payload }) =>
      pipe([
        tap((params) => {
          assert(true);
        }),
        get("FirewallPolicyResponse"),
      ]),
  },
  //TODO update test
  update: { method: "updateFirewallPolicy" },
  destroy: {
    method: "deleteFirewallPolicy",
    pickId,
    shouldRetryOnExceptionMessages: [
      "Unable to delete the object because it is still in use",
    ],
  },
  getByName: getByNameCore,
  tagger: () => ({ tagResource: tagResource, untagResource: untagResource }),

  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    //TODO
    dependencies: { kmskey },
    config,
  }) =>
    pipe([
      () => otherProps,
      defaultsDeep({
        Tags: buildTags({ config, namespace, name, UserTags: Tags }),
      }),
    ])(),
});
