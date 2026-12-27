import assert from "node:assert";
import {
  all,
  and,
  append,
  assign,
  callProp,
  defaultsDeep,
  eq,
  filterOut,
  first,
  flatMap,
  flatten,
  forEach,
  get,
  includes,
  isEmpty,
  keys,
  map,
  not,
  objOf,
  omit,
  or,
  pick,
  pipe,
  pluck,
  some,
  tap,
  tryCatch,
  when,
  lt,
} from "riocuru";
import querystring from "node:querystring";
import Logger from "@grucloud/core/logger.js";
const logger = Logger({ prefix: "IamRole" });
import { buildTags, removeRoleFromInstanceProfile } from "../AwsCommon.js";
import { getByNameCore, omitIfEmpty } from "@grucloud/core/Common.js";
import { updateResourceObject } from "@grucloud/core/updateResourceObject.js";
import { updateResourceArray } from "@grucloud/core/updateResourceArray.js";

import { AwsClient } from "../AwsClient.js";
import {
  createIAM,
  tagResourceIam,
  untagResourceIam,
  findInStatement,
  sortPolicies,
  ignoreErrorCodes,
  ignoreNotFound,
  omitEmptySids,
  omitEmptySidsIn,
  sortStatements,
  dependenciesFromPolicies,
} from "./IAMCommon.js";
import { createServiceLinkedRole } from "./IAMServiceLinkedRole.js";

const findName = () =>
  pipe(
    get("RoleName"),
    tap((RoleName) => {
      assert(RoleName);
    })
  );

const findId = () =>
  pipe(
    get("Arn"),
    tap((Arn) => {
      assert(Arn);
    })
  );

const pickId = pipe(
  pick(["RoleName"]),
  tap(({ RoleName }) => {
    assert(RoleName);
  })
);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/IAM.html#tagRole-property
const tagResource = tagResourceIam({ field: "RoleName", method: "tagRole" });

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/IAM.html#untagRole-property
const untagResource = untagResourceIam({
  field: "RoleName",
  method: "untagRole",
});

const cannotBeDeleted = () =>
  pipe(
    or(
      // Do not mess with CloudFormation/CDK roles.
      pipe(
        get("RoleName"),
        or(
          includes("cdk-"),
          //callProp("startsWith", "AWS"),
          callProp("startsWith", "stacksets-exec-"),
          eq("OrganizationAccountAccessRole")
        )
      ),
      //Path
      pipe(
        get("Path"),
        or(
          //
          includes("/aws-service-role"),
          includes("/aws-reserved/")
        )
      )
    )
  );

const managedByOther =
  ({ lives, config }) =>
  (live) =>
    pipe(
      () => live,
      or(
        cannotBeDeleted({ lives, config }),
        pipe(
          lives.getByType({
            type: "Stack",
            group: "CloudFormation",
            providerName: config.providerName,
          }),
          some(
            pipe(get("name"), append("-AWS"), (stackName) =>
              live.RoleName.includes(stackName)
            )
          )
        )
      )
    )();

const findDependencyRole =
  () =>
  ({ type, group, pathLive }) => ({
    type,
    group,
    list: true,
    dependencyIds: ({ lives, config }) =>
      pipe(
        all({
          statementInPolicies: pipe(
            get("Policies"),
            pluck("PolicyDocument"),
            pluck("Statement"),
            flatten
          ),
          statementInAssumeRolePolicyDocument: pipe(
            get("AssumeRolePolicyDocument.Statement")
          ),
        }),
        ({
          statementInPolicies = [],
          statementInAssumeRolePolicyDocument = [],
        }) => [...statementInPolicies, ...statementInAssumeRolePolicyDocument],
        flatMap(findInStatement({ type, group, lives, config, pathLive })),
        filterOut(isEmpty),
        tap.if(not(isEmpty), (id) => {
          assert(id);
        })
      ),
  });

export const findDependenciesRole = pipe(
  () => dependenciesFromPolicies,
  map(findDependencyRole())
);

//TODO retry listAttachedRolePolicies NoSuchEntity
const listAttachedRolePolicies = ({ endpoint }) =>
  pipe(
    tap(({ RoleName }) => {
      assert(RoleName);
      //logger.debug(`listAttachedRolePolicies: ${RoleName}`);
    }),
    all({ RoleName: get("RoleName"), MaxItems: 1e3 }),
    endpoint().listAttachedRolePolicies,
    get("AttachedPolicies"),
    sortPolicies
  );

const listInlinePolicies =
  ({ endpoint }) =>
  ({ RoleName }) =>
    pipe(
      () => ({ RoleName, MaxItems: 1e3 }),
      endpoint().listRolePolicies,
      get("PolicyNames", []),
      map(
        pipe(
          //TODO retry NoSuchEntity
          (PolicyName) => ({ RoleName, PolicyName }),
          endpoint().getRolePolicy,
          pick(["PolicyDocument", "PolicyName"]),
          assign({
            PolicyDocument: pipe(
              get("PolicyDocument"),
              querystring.decode,
              keys,
              first,
              JSON.parse,
              omitEmptySids
            ),
          })
        )
      )
    )();

// Exported for the tests
export const decorateRole = ({ endpoint }) =>
  pipe(
    assign({
      AssumeRolePolicyDocument: pipe(
        get("AssumeRolePolicyDocument"),
        querystring.unescape,
        JSON.parse,
        omitEmptySids,
        sortStatements
      ),
      Policies: listInlinePolicies({ endpoint }),
      AttachedPolicies: listAttachedRolePolicies({ endpoint }),
      InstanceProfiles: pipe(
        all({ RoleName: get("RoleName"), MaxItems: 1e3 }),
        endpoint().listInstanceProfilesForRole,
        get("InstanceProfiles"),
        map(pick(["InstanceProfileName", "InstanceProfileId", "Arn", "Path"]))
      ),
      Tags: pipe(pick(["RoleName"]), endpoint().listRoleTags, get("Tags")),
    }),
    omitIfEmpty([
      "Description",
      "Policies",
      "AttachedPolicies",
      "InstanceProfiles",
    ])
  );

const attachRolePolicies = ({ endpoint, name }) =>
  map((policy) =>
    endpoint().attachRolePolicy({
      PolicyArn: policy.live.Arn,
      RoleName: name,
    })
  );

const attachRoleAttachedPolicies = ({ endpoint, name }) =>
  map(({ PolicyArn }) =>
    endpoint().attachRolePolicy({
      PolicyArn,
      RoleName: name,
    })
  );

const updateAssumeRolePolicyDocument = ({ endpoint, live }) =>
  pipe(
    tap((payload) => {
      assert(payload);
      assert(endpoint);
      assert(live);
    }),
    get("AssumeRolePolicyDocument"),
    tap((AssumeRolePolicyDocument) => {
      assert(AssumeRolePolicyDocument);
    }),
    JSON.stringify,
    objOf("PolicyDocument"),
    defaultsDeep(pickId(live)),
    endpoint().updateAssumeRolePolicy
  );

const updateRole = ({ endpoint, live }) =>
  pipe(
    tap((payload) => {
      assert(payload);
      assert(endpoint);
      assert(live);
    }),
    pick(["Description", "MaxSessionDuration"]),
    defaultsDeep(pickId(live)),
    endpoint().updateRole
  );

const addAttachedPolicies = ({ endpoint, live }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
      assert(live);
    }),
    pick(["PolicyArn"]),
    defaultsDeep(pickId(live)),
    endpoint().attachRolePolicy
  );

const removeAttachedPolicies = ({ endpoint, live }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
      assert(live);
    }),
    pick(["PolicyArn"]),
    defaultsDeep(pickId(live)),
    endpoint().detachRolePolicy
  );

const iamRoleIam = pipe(get("config"), createIAM);

const iamRoleClient = ({ spec, config, iam }) =>
  AwsClient({ spec, config })(iam);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/IAM.html#listRoles-property
const iamRoleGetList = ({ client }) =>
  client.getList({
    method: "listRoles",
    getParam: "Roles",
    filterResource: pipe(
      and(
        pipe(
          get("CreateDate"),
          (createDate) => new Date(createDate),
          lt(new Date("2021-09-11"))
        ),
        pipe(
          get("RoleName"),
          or(
            includes("AWSServiceRoleForLexV2Bots"),
            not(includes("AWSServiceRole"))
          )
        )
      )
    ),
    ignoreErrorCodes: ["NoSuchEntityException"],
    decorate: decorateRole,
  });

const iamRoleGetByName = ({ getList }) => getByNameCore({ getList, findName });

const iamRoleGetById =
  ({ getByName }) =>
  () =>
    pipe(({ RoleName }) => ({ name: RoleName }), getByName);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/IAM.html#createRole-property
//TODO getById
const iamRoleCreate = ({ client, config }) =>
  client.create({
    method: "createRole",
    pickCreated:
      ({ payload }) =>
      () =>
        payload,
    filterPayload: pipe(
      omit(["Policies", "AttachedPolicies"]),
      assign({
        AssumeRolePolicyDocument: pipe(
          get("AssumeRolePolicyDocument"),
          JSON.stringify
        ),
      })
    ),
    postCreate: ({
      endpoint,
      name,
      payload,
      resolvedDependencies: { policies },
    }) =>
      pipe(
        pipe(
          () => payload,
          get("Policies", []),
          map(
            pipe(
              pick(["PolicyName", "PolicyDocument"]),
              assign({
                PolicyDocument: pipe(get("PolicyDocument"), JSON.stringify),
              }),
              defaultsDeep({ RoleName: name }),
              endpoint().putRolePolicy
            )
          )
        ),
        pipe(() => policies, attachRolePolicies({ endpoint, name })),
        pipe(
          () => payload,
          get("AttachedPolicies", []),
          attachRoleAttachedPolicies({ endpoint, name })
        )
      ),
    config,
  });

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/IAM.html#updateAssumeRolePolicy-property
// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/IAM.html#updateRole-property
const iamRoleUpdate =
  ({ iam }) =>
  (params) =>
    pipe(
      tap(() => {
        assert(params);
      }),
      () => params,
      assign({ endpoint: () => iam }),
      updateResourceObject({
        path: "AssumeRolePolicyDocument",
        onDeleted: updateAssumeRolePolicyDocument,
        onAdded: updateAssumeRolePolicyDocument,
        onUpdated: updateAssumeRolePolicyDocument,
      }),
      () => params,
      assign({ endpoint: () => iam }),
      updateResourceObject({
        path: "Description",
        onDeleted: updateRole,
        onAdded: updateRole,
        onUpdated: updateRole,
      }),
      () => params,
      updateResourceArray({
        endpoint: iam,
        arrayPath: "AttachedPolicies",
        onAdd: addAttachedPolicies,
        onRemove: removeAttachedPolicies,
      })
    )();

// Exported for the tests
export const iamRolePreDestroy = ({ endpoint }) =>
  tap((live) =>
    pipe(
      () => live,
      ({ RoleName }) =>
        pipe(
          () => ({ RoleName, MaxItems: 1e3 }),
          endpoint().listInstanceProfilesForRole,
          get("InstanceProfiles"),
          forEach(
            tryCatch(
              pipe(
                all({
                  RoleName: () => RoleName,
                  InstanceProfileName: get("InstanceProfileName"),
                }),
                removeRoleFromInstanceProfile({ endpoint })
              ),
              (error, { InstanceProfileName }) =>
                pipe(
                  tap(() => {
                    logger.error(
                      `error removeRoleFromInstanceProfile ${RoleName}, ${error}`
                    );
                  }),
                  () => ({ error, RoleName, InstanceProfileName })
                )()
            )
          ),
          () => ({ RoleName, MaxItems: 1e3 }),
          endpoint().listAttachedRolePolicies,
          get("AttachedPolicies"),
          forEach(
            pipe(
              pick(["PolicyArn"]),
              defaultsDeep({ RoleName }),
              ignoreNotFound(endpoint().detachRolePolicy)
            )
          ),
          () => ({ RoleName, MaxItems: 1e3 }),
          endpoint().listRolePolicies,
          get("PolicyNames"),
          forEach(
            pipe(
              objOf("PolicyName"),
              defaultsDeep({ RoleName }),
              ignoreNotFound(endpoint().deleteRolePolicy)
            )
          )
        )()
    )()
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/IAM.html#deleteRole-property
const iamRoleDestroy = ({ client, getById, config }) =>
  client.destroy({
    pickId,
    preDestroy: iamRolePreDestroy,
    method: "deleteRole",
    ignoreErrorCodes,
    shouldRetryOnExceptionCodes: ["DeleteConflictException"],
    getById,
    config,
  });

const iamRoleConfigDefault = ({
  name,
  properties: { Tags, ...otherProps },
  namespace,
  dependencies: { policies },
  config,
}) =>
  pipe(
    tap(() => {
      assert(name);
    }),
    () => otherProps,
    omitEmptySidsIn("AssumeRolePolicyDocument"),
    when(
      get("Policies"),
      assign({
        Policies: pipe(get("Policies"), map(omitEmptySidsIn("PolicyDocument"))),
      })
    ),
    defaultsDeep({
      Tags: buildTags({
        name,
        config,
        namespace,
        UserTags: Tags,
      }),
    }),
    when(
      () => policies,
      assign({
        AttachedPolicies: ({ AttachedPolicies = [] }) =>
          pipe(
            () => policies,
            pluck("live"),
            filterOut(isEmpty),
            map(all({ PolicyArn: get("Arn"), PolicyName: get("PolicyName") })),
            (policies) => [...policies, ...AttachedPolicies]
          )(),
      })
    )
  )();

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/IAM.html
export const IAMRole = ({ spec, config }) =>
  pipe(
    { spec, config, configDefault: iamRoleConfigDefault },
    assign({
      iam: iamRoleIam,
    }),
    assign({
      client: iamRoleClient,
      update: iamRoleUpdate,
    }),
    assign({
      getList: iamRoleGetList,
      create: iamRoleCreate,
    }),
    assign({
      getByName: iamRoleGetByName,
    }),
    assign({
      getById: iamRoleGetById,
    }),
    assign({
      destroy: iamRoleDestroy,
    }),
    ({
      spec,
      getByName,
      getById,
      create,
      destroy,
      update,
      getList,
      configDefault,
      iam,
    }) => ({
      spec,
      findId,
      getByName,
      getById,
      cannotBeDeleted,
      findName,
      create,
      createReadOnly: createServiceLinkedRole({ endpoint: iam }),
      destroy,
      update,
      getList,
      configDefault,
      managedByOther,
      tagResource: tagResource({ endpoint: iam }),
      untagResource: untagResource({ endpoint: iam }),
    })
  );
