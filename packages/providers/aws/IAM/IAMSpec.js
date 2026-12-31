import assert from "node:assert";
import {
  assign,
  defaultsDeep,
  eq,
  filterOut,
  find,
  get,
  includes,
  isEmpty,
  map,
  pick,
  pipe,
  pluck,
  switchCase,
  tap,
  unless,
  when,
} from "riocuru";
import { omitIfEmpty } from "@grucloud/core/Common.js";
import { findLiveById } from "@grucloud/core/generatorUtils.js";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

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

const createResource = pipe(
  withReadOnlyFields(import.meta.dirname),
  createAwsService
);

export default pipe(
  () => [
    createResource(IAMGroup({ compare })),
    createResource(IAMGroupPolicy({ compare })),
    createResource(IAMInstanceProfile({ compare })),
    createResource(IAMOpenIDConnectProvider({ compare })),
    {
      type: "Policy",
      Client: IAMPolicy,
      inferName: () =>
        pipe(
          get("PolicyName"),
          tap((PolicyName) => {
            assert(PolicyName);
          })
        ),
      isOurMinion: isOurMinionIamPolicy,
      compare: compare({
        filterAll: () =>
          pipe(
            //TODO description
            pick(["PolicyDocument"])
          ),
      }),
      filterLive: switchCase(
        get("resource.cannotBeDeleted"),
        () => pick(["Arn"]),
        ({ providerConfig, lives }) =>
          pipe(
            pick(["PolicyName", "PolicyDocument", "Path", "Description"]),
            assign({
              PolicyName: pipe(
                get("PolicyName"),
                replaceRegion({ lives, providerConfig })
              ),
            }),
            assignPolicyDocumentAccountAndRegion({ providerConfig, lives })
          )
      ),
      dependencies: buildDependenciesPolicy({ policyKey: "PolicyDocument" }),
    },
    {
      type: "Role",
      Client: IAMRole,
      inferName: () => get("RoleName"),
      propertiesDefault: { Path: "/", MaxSessionDuration: 3600 },
      propertiesRemovable: ["AttachedPolicies", "Description"],
      compare: compare({
        filterAll: () =>
          pipe(
            pick([
              "AssumeRolePolicyDocument",
              "AttachedPolicies",
              "Policies",
              "Description",
              "MaxSessionDuration",
            ])
          ),
      }),
      ignoreResource: ignoreResourceCdk,
      filterLive: ({ lives, resource, providerConfig }) =>
        pipe(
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
            RoleName: pipe(
              get("RoleName"),
              replaceAccountAndRegion({ lives, providerConfig })
            ),
          }),
          when(
            get("AttachedPolicies"),
            assign({
              AttachedPolicies: pipe(
                get("AttachedPolicies"),
                filterOut(({ PolicyArn }) =>
                  pipe(
                    () => PolicyArn,
                    findLiveById({
                      type: "Policy",
                      group: "IAM",
                      lives,
                      providerName: resource.providerName,
                    })
                  )()
                )
              ),
            })
          ),
          when(
            get("AssumeRolePolicyDocument"),
            assign({
              AssumeRolePolicyDocument: pipe(
                get("AssumeRolePolicyDocument"),
                assignPolicyAccountAndRegion({ providerConfig, lives })
              ),
            })
          ),
          assign({
            Policies: pipe(
              get("Policies", []),
              map(
                assignPolicyDocumentAccountAndRegion({ providerConfig, lives })
              )
            ),
          }),
          omitIfEmpty(["Description", "Policies", "AttachedPolicies"])
        ),
      dependencies: {
        policies: {
          type: "Policy",
          group: "IAM",
          list: true,
          dependencyIds: () =>
            pipe(get("AttachedPolicies"), pluck("PolicyArn")),
          findDependencyNames: ({ resource, lives }) =>
            pipe(
              () => resource.dependencies,
              find(eq(get("groupType"), `IAM::Policy`)),
              get("ids"),
              map((id) =>
                pipe(
                  () => id,
                  findLiveById({
                    type: "Policy",
                    group: "IAM",
                    lives,
                    providerName: resource.providerName,
                  }),
                  get("name")
                )()
              ),
              filterOut(isEmpty),
              (dependencyVarNames) => ({ list: true, dependencyVarNames })
            )(),
        },
        openIdConnectProvider: {
          type: "OpenIDConnectProvider",
          group: "IAM",
          parent: true,
          dependencyId: ({ lives, config }) =>
            pipe(
              get("AssumeRolePolicyDocument.Statement"),
              pluck("Principal.Federated"),
              filterOut(isEmpty),
              unless(isEmpty, (oidps) =>
                pipe(
                  lives.getByType({
                    type: "OpenIDConnectProvider",
                    group: "IAM",
                    providerName: config.providerName,
                  }),
                  find((connectProvider) =>
                    pipe(() => oidps, includes(connectProvider.id))()
                  ),
                  get("id")
                )()
              )
            ),
        },
        ...findDependenciesRole(),
      },
    },
    createResource(IAMSAMLProvider({ compare })),
    createResource(IAMUser({ compare })),
    createResource(IAMUserPolicy({ compare })),
    createResource(IAMVirtualMFADevice({ compare })),
  ],
  map(defaultsDeep({ group: GROUP, isOurMinion, compare: compare({}) }))
);
