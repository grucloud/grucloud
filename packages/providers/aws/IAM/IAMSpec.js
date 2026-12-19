import assert from "node:assert";
import rubico from "rubico";
const { pipe, assign, map, tap, get, pick, switchCase, eq, not, filter } =
  rubico;
import rubicoX from "rubico/x/index.js";
const {
  forEach,
  pluck,
  when,
  isString,
  prepend,
  callProp,
  isEmpty,
  find,
  defaultsDeep,
  includes,
  unless,
} = rubicoX;
import { omitIfEmpty } from "@grucloud/core/Common.js";
import { findLiveById } from "@grucloud/core/generatorUtils.js";

import { createAwsService } from "../AwsService.js";

import { IAMGroup } from "./IAMGroup.js";
import { IAMGroupPolicy } from "./IAMGroupPolicy.js";
import { IAMRole, findDependenciesRole } from "./IAMRole.js";
import { IAMInstanceProfile } from "./IAMInstanceProfile.js";
import { IAMOpenIDConnectProvider } from "./IAMOpenIDConnectProvider.js";
import { IAMPolicy, isOurMinionIamPolicy } from "./IAMPolicy.js";
import { IAMUser } from "./IAMUser.js";
import { IAMSAMLProvider } from "./IAMSAMLProvider.js";
import { IAMUserPolicy } from "./IAMUserPolicy.js";
import { IAMVirtualMFADevice } from "./IAMVirtualMFADevice.js";

import {
  buildDependenciesPolicy,
  assignPolicyDocumentAccountAndRegion,
  assignPolicyAccountAndRegion,
} from "./IAMCommon.js";

import {
  compareAws,
  isOurMinion,
  ignoreResourceCdk,
  replaceRegion,
  replaceAccountAndRegion,
} from "../AwsCommon.js";

const GROUP = "IAM";

const compare = compareAws({});

export default pipe([
  () => [
    createAwsService(IAMGroup({ compare })),
    createAwsService(IAMGroupPolicy({ compare })),
    createAwsService(IAMInstanceProfile({ compare })),
    createAwsService(IAMOpenIDConnectProvider({ compare })),
    {
      type: "Policy",
      Client: IAMPolicy,
      inferName: () =>
        pipe([
          get("PolicyName"),
          tap((PolicyName) => {
            assert(PolicyName);
          }),
        ]),
      isOurMinion: isOurMinionIamPolicy,
      compare: compare({
        filterAll: () =>
          pipe([
            //TODO description
            pick(["PolicyDocument"]),
          ]),
      }),
      filterLive: switchCase([
        get("resource.cannotBeDeleted"),
        () => pick(["Arn"]),
        ({ providerConfig, lives }) =>
          pipe([
            pick(["PolicyName", "PolicyDocument", "Path", "Description"]),
            assign({
              PolicyName: pipe([
                get("PolicyName"),
                replaceRegion({ lives, providerConfig }),
              ]),
            }),
            assignPolicyDocumentAccountAndRegion({ providerConfig, lives }),
          ]),
      ]),
      dependencies: buildDependenciesPolicy({ policyKey: "PolicyDocument" }),
    },
    {
      type: "Role",
      Client: IAMRole,
      inferName: () => get("RoleName"),
      propertiesDefault: { Path: "/", MaxSessionDuration: 3600 },
      compare: compare({
        filterAll: () =>
          pipe([
            pick([
              "AssumeRolePolicyDocument",
              "AttachedPolicies",
              "Policies",
              "Description",
              "MaxSessionDuration",
            ]),
          ]),
      }),
      ignoreResource: ignoreResourceCdk,
      transformDependencies: ({ provider }) =>
        pipe([
          assign({
            policies: pipe([
              get("policies", []),
              tap((params) => {
                assert(true);
              }),
              forEach(
                when(isString, (name) =>
                  provider.IAM.usePolicy({
                    name: pipe([
                      () => name,
                      callProp("replace", "arn:aws:iam::aws:policy/", ""),
                    ])(),
                    properties: () => ({
                      Arn: name,
                      PolicyName: name,
                      Path: pipe([
                        () => name,
                        callProp("replace", "arn:aws:iam::aws:policy/", ""),
                        callProp("split", "/"),
                        callProp("slice", 0, -1),
                        callProp("join", "/"),
                        prepend("/"),
                      ])(),
                    }),
                  })
                )
              ),
            ]),
          }),
        ]),
      filterLive: ({ lives, resource, providerConfig }) =>
        pipe([
          tap((params) => {
            assert(lives);
            assert(resource);
          }),
          pick([
            "RoleName",
            "Description",
            "MaxSessionDuration",
            "Path",
            "AssumeRolePolicyDocument",
            "Policies",
            "AttachedPolicies",
          ]),
          assign({
            RoleName: pipe([
              get("RoleName"),
              replaceAccountAndRegion({ lives, providerConfig }),
            ]),
          }),
          when(
            get("AttachedPolicies"),
            assign({
              AttachedPolicies: pipe([
                get("AttachedPolicies"),
                filter(
                  not(({ PolicyArn }) =>
                    pipe([
                      () => PolicyArn,
                      findLiveById({
                        type: "Policy",
                        group: "IAM",
                        lives,
                        providerName: resource.providerName,
                      }),
                    ])()
                  )
                ),
              ]),
            })
          ),
          when(
            get("AssumeRolePolicyDocument"),
            assign({
              AssumeRolePolicyDocument: pipe([
                get("AssumeRolePolicyDocument"),
                assignPolicyAccountAndRegion({ providerConfig, lives }),
              ]),
            })
          ),
          assign({
            Policies: pipe([
              get("Policies", []),
              map(
                assignPolicyDocumentAccountAndRegion({ providerConfig, lives })
              ),
            ]),
          }),
          omitIfEmpty(["Description", "Policies", "AttachedPolicies"]),
        ]),
      dependencies: {
        policies: {
          type: "Policy",
          group: "IAM",
          list: true,
          dependencyIds: () =>
            pipe([get("AttachedPolicies"), pluck("PolicyArn")]),
          findDependencyNames: ({ resource, lives }) =>
            pipe([
              () => resource.dependencies,
              find(eq(get("groupType"), `IAM::Policy`)),
              get("ids"),
              map((id) =>
                pipe([
                  () => id,
                  findLiveById({
                    type: "Policy",
                    group: "IAM",
                    lives,
                    providerName: resource.providerName,
                  }),
                  get("name"),
                ])()
              ),
              filter(not(isEmpty)),
              (dependencyVarNames) => ({ list: true, dependencyVarNames }),
              tap((params) => {
                assert(true);
              }),
            ])(),
        },
        openIdConnectProvider: {
          type: "OpenIDConnectProvider",
          group: "IAM",
          parent: true,
          dependencyId: ({ lives, config }) =>
            pipe([
              get("AssumeRolePolicyDocument.Statement"),
              pluck("Principal.Federated"),
              filter(not(isEmpty)),
              unless(isEmpty, (oidps) =>
                pipe([
                  lives.getByType({
                    type: "OpenIDConnectProvider",
                    group: "IAM",
                    providerName: config.providerName,
                  }),
                  find((connectProvider) =>
                    pipe([() => oidps, includes(connectProvider.id)])()
                  ),
                  get("id"),
                ])()
              ),
            ]),
        },
        ...findDependenciesRole(),
      },
    },
    createAwsService(IAMSAMLProvider({ compare })),
    createAwsService(IAMUser({ compare })),
    createAwsService(IAMUserPolicy({ compare })),
    createAwsService(IAMVirtualMFADevice({ compare })),
  ],
  map(defaultsDeep({ group: GROUP, isOurMinion, compare: compare({}) })),
]);
