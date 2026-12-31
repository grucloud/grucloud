import assert from "node:assert";
import {
  assign,
  defaultsDeep,
  eq,
  filter,
  get,
  isEmpty,
  map,
  objOf,
  or,
  pick,
  pipe,
  tap,
  unless,
} from "riocuru";
import { updateResourceArray } from "@grucloud/core/updateResourceArray.js";
import { getByNameCore, omitIfEmpty } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";
import { buildTags } from "../AwsCommon.js";

import { Tagger } from "./SSOAdminCommon.js";
import { listAll } from "../paging.js";

const buildArn = () =>
  pipe(
    get("PermissionSetArn"),
    tap((arn) => {
      assert(arn);
    })
  );

const pickId = pipe(
  tap(({ InstanceArn, PermissionSetArn }) => {
    assert(InstanceArn);
    assert(PermissionSetArn);
  }),
  pick(["InstanceArn", "PermissionSetArn"])
);

const assignTags = ({ buildArn, endpoint, InstanceArn }) =>
  pipe(
    assign({
      Tags: pipe(
        buildArn,
        (ResourceArn) => ({ InstanceArn, ResourceArn }),
        endpoint().listTagsForResource,
        get("Tags")
      ),
    })
  );

const decorate = ({ endpoint, live }) =>
  pipe(
    defaultsDeep({ InstanceArn: live.InstanceArn }),
    assign({
      AccountIds: pipe(
        pickId,
        listAll({
          list: endpoint().listAccountsForProvisionedPermissionSet,
          getParam: "AccountIds",
        })
      ),
      ManagedPolicies: pipe(
        pickId,
        listAll({
          list: endpoint().listManagedPoliciesInPermissionSet,
          getParam: "AttachedManagedPolicies",
        })
      ),
      CustomerManagedPolicies: pipe(
        pickId,
        listAll({
          list: endpoint().listCustomerManagedPolicyReferencesInPermissionSet,
          getParam: "CustomerManagedPolicyReferences",
        })
      ),
      InlinePolicy: pipe(
        pickId,
        endpoint().getInlinePolicyForPermissionSet,
        get("InlinePolicy"),
        unless(isEmpty, JSON.parse)
      ),
    }),
    omitIfEmpty(["ManagedPolicies", "CustomerManagedPolicies", "InlinePolicy"]),
    assignTags({
      endpoint,
      buildArn: buildArn(),
      InstanceArn: live.InstanceArn,
    })
  );

const cannotBeDeleted = () => pipe(eq(get("Name"), "AdministratorAccess"));

const createInlinePolicy = ({ endpoint, live }) =>
  pipe(
    get("InlinePolicy"),
    JSON.stringify,
    objOf("InlinePolicy"),
    defaultsDeep(pickId(live)),
    endpoint().putInlinePolicyToPermissionSet
  );

const attachManagedPolicy = ({ endpoint, live }) =>
  pipe(
    // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SSOAdmin.html#attachManagedPolicyToPermissionSet-property
    ({ Arn }) => ({
      ManagedPolicyArn: Arn,
    }),
    defaultsDeep(pickId(live)),
    endpoint().attachManagedPolicyToPermissionSet
  );

const detachManagedPolicy = ({ endpoint, live }) =>
  pipe(
    ({ Arn }) => ({
      ManagedPolicyArn: Arn,
    }),
    defaultsDeep(pickId(live)),
    endpoint().detachManagedPolicyFromPermissionSet
  );

const attachCustomerPolicy = ({ endpoint, live }) =>
  pipe(
    tap(({ Name, Path }) => {
      assert(Path);
      assert(Name);
    }),
    ({ Name, Path }) => ({
      CustomerManagedPolicyReference: { Name, Path },
    }),
    defaultsDeep(pickId(live)),
    endpoint().attachCustomerManagedPolicyReferenceToPermissionSet
  );

const detachCustomerPolicy = ({ endpoint, live }) =>
  pipe(
    tap(({ Name, Path }) => {
      assert(Path);
      assert(Name);
    }),
    ({ Name, Path }) => ({
      CustomerManagedPolicyReference: { Name, Path },
    }),
    defaultsDeep(pickId(live)),
    endpoint().detachCustomerManagedPolicyReferenceFromPermissionSet
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SSOAdmin.html
export const SSOAdminPermissionSet = ({}) => ({
  package: "sso-admin",
  client: "SSOAdmin",
  type: "PermissionSet",
  propertiesDefault: {},
  propertiesRemovable: [
    "CustomerManagedPolicies",
    "InlinePolicy",
    "ManagedPolicies",
  ],
  omitProperties: [
    "PermissionSetArn",
    "CreatedDate",
    "InstanceArn",
    "AccountIds",
  ],
  inferName: () =>
    pipe(
      get("Name"),
      tap((Name) => {
        assert(Name);
      })
    ),
  dependencies: {
    identityStore: {
      type: "Instance",
      group: "SSOAdmin",
      parent: true,
      //excludeDefaultDependencies: true,
      dependencyId: ({ lives, config }) =>
        pipe(
          get("InstanceArn"),
          tap((InstanceArn) => {
            assert(InstanceArn);
          })
        ),
    },
    iamPolicies: {
      type: "Policy",
      group: "IAM",
      list: true,
      dependencyIds: ({ lives, config }) =>
        pipe(
          get("CustomerManagedPolicies"),
          map(
            pipe(
              get("Name"),
              lives.getByName({
                type: "Policy",
                group: "IAM",
                providerName: config.providerName,
              }),
              get("id")
            )
          )
        ),
    },
  },
  cannotBeDeleted,
  managedByOther: cannotBeDeleted,
  findName: () =>
    pipe(
      get("Name"),
      tap((name) => {
        assert(name);
      })
    ),
  findId: () =>
    pipe(
      get("PermissionSetArn"),
      tap((id) => {
        assert(id);
      })
    ),
  ignoreErrorCodes: ["ResourceNotFoundException"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SSOAdmin.html#getPermissionSet-property
  getById: {
    method: "describePermissionSet",
    getField: "PermissionSet",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SSOAdmin.html#createPermissionSet-property
  create: {
    method: "createPermissionSet",
    pickCreated: ({ payload }) =>
      pipe(
        get("PermissionSet"),
        defaultsDeep({ InstanceArn: payload.InstanceArn })
      ),
    postCreate:
      ({ endpoint, payload, created }) =>
      (live) =>
        pipe(
          () => payload,
          // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SSOAdmin.html#attachManagedPolicyToPermissionSet-property
          tap.if(
            get("ManagedPolicies"),
            pipe(
              get("ManagedPolicies"),
              map.series(attachManagedPolicy({ endpoint, live }))
            )
          ),
          tap.if(
            get("CustomerManagedPolicies"),
            pipe(
              get("CustomerManagedPolicies"),
              map.series(attachCustomerPolicy({ endpoint, live }))
            )
          ),
          tap.if(get("InlinePolicy"), createInlinePolicy({ endpoint, live }))
        )(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SSOAdmin.html#deletePermissionSet-property
  destroy: {
    preDestroy: ({ endpoint }) =>
      tap((live) =>
        pipe(
          () => live,
          get("AccountIds"),
          map(
            pipe(
              (AccountId) => ({
                AccountId,
                PermissionSetArn: live.PermissionSetArn,
                InstanceArn: live.InstanceArn,
              }),
              listAll({
                list: endpoint().listAccountAssignments,
                getParam: "AccountAssignments",
              }),
              map(
                pipe(
                  ({ AccountId, ...other }) => ({
                    TargetId: AccountId,
                    ...other,
                  }),
                  defaultsDeep({
                    PermissionSetArn: live.PermissionSetArn,
                    InstanceArn: live.InstanceArn,
                    TargetType: "AWS_ACCOUNT",
                  }),
                  endpoint().deleteAccountAssignment
                )
              )
            )
          )
        )()
      ),
    method: "deletePermissionSet",
    pickId,
  },
  getByName: getByNameCore,
  getList: ({ client, endpoint, getById, config }) =>
    pipe(
      {
        parent: { type: "Instance", group: "SSOAdmin" },
        pickKey: pipe(
          pick(["InstanceArn"]),
          tap(({ InstanceArn }) => {
            assert(InstanceArn);
          })
        ),
        method: "listPermissionSets",
        getParam: "PermissionSets",
        config,
        decorate: ({ parent }) =>
          pipe(
            (PermissionSetArn) => ({
              InstanceArn: parent.InstanceArn,
              PermissionSetArn,
            }),
            getById({})
          ),
      },
      client.getListWithParent
    ),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SSOAdmin.html#updatePermissionSet-property
  update:
    ({ endpoint, getById }) =>
    ({ payload, live, diff }) =>
      pipe(
        // ManagedPolicies
        () => ({ payload, live, diff }),
        updateResourceArray({
          endpoint,
          arrayPath: "ManagedPolicies",
          onAdd: attachManagedPolicy,
          onRemove: detachManagedPolicy,
        }),
        // CustomerManagedPolicies
        () => ({ payload, live, diff }),
        updateResourceArray({
          endpoint,
          arrayPath: "CustomerManagedPolicies",
          onAdd: attachCustomerPolicy,
          onRemove: detachCustomerPolicy,
        }),
        // InlinePolicy
        tap.if(
          get("targetDiff.added.InlinePolicy"),
          pipe(
            () => live,
            pickId,
            endpoint().deleteInlinePolicyFromPermissionSet
          )
        ),
        tap.if(
          or(
            get("liveDiff.added.InlinePolicy"),
            get("liveDiff.updated.InlinePolicy")
          ),
          pipe(() => payload, createInlinePolicy({ endpoint, live }))
        )
      )(),
  tagger: pipe(
    ({ config }) => ({
      buildArn: buildArn(config),
      additionalParams: pipe(pick(["InstanceArn"])),
    }),
    Tagger
  ),
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    dependencies: { identityStore },
    config,
  }) =>
    pipe(
      tap((params) => {
        assert(config);
        assert(identityStore);
      }),
      () => otherProps,
      defaultsDeep({
        InstanceArn: getField(identityStore, "InstanceArn"),
        Tags: buildTags({ name, config, namespace, UserTags: Tags }),
      })
    )(),
});
