import assert from "node:assert";
import {
  all,
  assign,
  defaultsDeep,
  filter,
  filterOut,
  get,
  gte,
  isEmpty,
  isIn,
  last,
  map,
  or,
  pick,
  pipe,
  size,
  some,
  tap,
  tryCatch,
  when,
} from "riocuru";
import Logger from "@grucloud/core/logger.js";
const logger = Logger({ prefix: "IamPolicy" });
import { tos } from "@grucloud/core/tos.js";
import { buildTags, findNamespaceInTags, isOurMinion } from "../AwsCommon.js";
import { mapPoolSize, getByNameCore } from "@grucloud/core/Common.js";

import { AwsClient } from "../AwsClient.js";
import {
  createIAM,
  tagResourceIam,
  untagResourceIam,
  createFetchPolicyDocument,
  ignoreErrorCodes,
  omitEmptySidsIn,
} from "./IAMCommon.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/IAM.html#tagPolicy-property
const tagResource = tagResourceIam({
  field: "Arn",
  propertyName: "PolicyArn",
  method: "tagPolicy",
});

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/IAM.html#untagPolicy-property
const untagResource = untagResourceIam({
  field: "Arn",
  propertyName: "PolicyArn",
  method: "untagPolicy",
});

const pickId = pipe(({ Arn }) => ({ PolicyArn: Arn }));
const findId = () => get("Arn");

const iamPolicyIam = pipe(get("config"), createIAM);

const iamPolicyClient = ({ spec, config, iam }) =>
  AwsClient({ spec, config })(iam);

const iamPolicyFetchPolicyDocument = ({ iam }) =>
  createFetchPolicyDocument({ iam });

const iamPolicyFindName = () => (live) =>
  pipe(
    () => live,
    get("name"),
    when(isEmpty, () => live.PolicyName),
    tap((name) => {
      assert(name, `no name in ${JSON.stringify(live)}`);
    })
  )();

const iamPolicyFindNamespace =
  ({ config }) =>
  (live) =>
    pipe(
      tap((params) => {
        assert(live);
      }),
      () => live,
      get("namespace"),
      when(
        isEmpty,
        pipe(() => ({ live }), findNamespaceInTags({ config }))
      ),
      tap((namespace) => {
        logger.debug(`findNamespace ${namespace}`);
      })
    )();

const iamPolicyAddTargets =
  ({ fetchPolicyVersion, config, fetchPolicyDocument }) =>
  ({ resources = [], policies } = {}) =>
    pipe(
      tap(() => {
        logger.info(
          `addTargets #policies: ${size(policies)}, #resources: ${size(
            resources
          )}`
        );
      }),
      () => resources,
      filter(get("readOnly")),
      map(
        pipe(
          ({ name, namespace, properties }) => ({
            name,
            ...(namespace && { namespace }),
            ...properties({ config }),
          }),
          assign({
            PolicyDocument: pipe(
              assign({ Versions: fetchPolicyVersion }),
              pipe(
                all({ PolicyArn: get("Arn"), Versions: get("Versions") }),
                fetchPolicyDocument
              )
            ),
          })
        )
      ),
      (readOnlyResources) => [...policies, ...readOnlyResources],
      tap((policiesAll) => {
        logger.info(`addTargets #policies  ${size(policiesAll)}`);
      })
    )();

const iamPolicyFetchPolicyVersion = ({ iam }) =>
  pipe(
    ({ Arn }) => iam().listPolicyVersions({ PolicyArn: Arn }),
    get("Versions")
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/IAM.html#listPolicies-property
const iamPolicyGetList =
  ({ getById, iam, addTargets }) =>
  ({ params, resources } = {}) =>
    pipe(
      tap(() => {
        logger.debug(`getList iam policy`);
      }),
      () => iam().listPolicies({ ...params, Scope: "Local", MaxItems: 1e3 }),
      tap(({ Policies }) => {
        logger.debug(`getList: ${Policies.length}`);
      }),
      get("Policies"),
      tap((policies) => {
        logger.debug(`getList: ${policies.length}`);
      }),
      map.pool(
        mapPoolSize,
        tryCatch(getById({}), (error, policy) =>
          pipe(
            tap(() => {
              logger.error(
                `getList policy error: ${tos({
                  error,
                  policy,
                })}`
              );
            }),
            () => ({ error, policy })
          )()
        )
      ),

      (policies) => ({ policies, resources }),
      addTargets
    )();

const iamPolicyGetByName = ({ getList, findName }) =>
  getByNameCore({ getList, findName });

const iamPolicyGetById = ({
  client,
  fetchPolicyVersion,
  fetchPolicyDocument,
  iam,
}) =>
  client.getById({
    pickId,
    method: "getPolicy",
    getField: "Policy",
    ignoreErrorCodes,
    decorate: () =>
      pipe(
        assign({
          Versions: fetchPolicyVersion,
        }),
        assign({
          PolicyDocument: pipe(
            all({ PolicyArn: get("Arn"), Versions: get("Versions") }),
            fetchPolicyDocument
          ),
          EntitiesForPolicy: pipe(
            ({ Arn }) =>
              iam().listEntitiesForPolicy({
                PolicyArn: Arn,
              }),
            pick(["PolicyGroups", "PolicyUsers", "PolicyRoles"])
          ),
        })
      ),
  });

const iamPolicyFilterPayload = assign({
  PolicyDocument: pipe(get("PolicyDocument"), JSON.stringify),
});

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/IAM.html#createPolicy-property
const iamPolicyCreate = ({ client, filterPayload, getById }) =>
  client.create({
    method: "createPolicy",
    filterPayload,
    pickCreated: () => get("Policy"),
    getById,
  });

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/IAM.html#createPolicyVersion-property
const iamPolicyUpdate = ({
  client,
  getById,
  config,
  deletePolicyVersion,
  filterPayload,
}) =>
  client.update({
    preUpdate:
      ({ endpoint }) =>
      ({ Arn, Versions }) =>
        pipe(
          () => Versions,
          filterOut(get("IsDefaultVersion")),
          tap.if(
            gte(size, 4),
            pipe(last, deletePolicyVersion({ endpoint, PolicyArn: Arn }))
          )
        ),
    pickId,
    method: "createPolicyVersion",
    filterParams: ({ payload, live }) =>
      pipe(
        () => payload,
        pick(["PolicyDocument"]),
        filterPayload,
        defaultsDeep({ SetAsDefault: true }),
        defaultsDeep(pickId(live))
      )(),
    getById,
    config,
  });

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/IAM.html#deletePolicy-property
const iamPolicyDetatchPolicy =
  ({ endpoint }) =>
  ({ Arn: PolicyArn }) =>
    pipe(
      tap(() => {
        assert(PolicyArn);
      }),
      () => ({
        PolicyArn,
      }),
      endpoint().listEntitiesForPolicy,

      all({
        PolicyUsers: pipe(
          get("PolicyUsers"),

          map(({ UserName }) =>
            endpoint().detachUserPolicy({
              PolicyArn,
              UserName,
            })
          )
        ),
        PolicyGroups: pipe(
          get("PolicyGroups"),

          map(({ GroupName }) =>
            endpoint().detachGroupPolicy({
              PolicyArn,
              GroupName,
            })
          )
        ),
        PolicyRoles: pipe(
          get("PolicyRoles"),

          map(({ RoleName }) =>
            endpoint().detachRolePolicy({
              PolicyArn,
              RoleName,
            })
          )
        ),
      })
    )();

const iamPolicyDeletePolicyVersion =
  ({ iam }) =>
  ({ PolicyArn }) =>
    tryCatch(
      pipe(
        tap(({ VersionId }) => {
          assert(PolicyArn);
          assert(VersionId);
        }),
        all({ PolicyArn: () => PolicyArn, VersionId: get("VersionId") }),
        iam().deletePolicyVersion
      ),
      pipe(
        tap((error) => {
          logger.error(`error in deletePolicyVersion ${PolicyArn}`);
          logger.error(error);
        })
      )
    );

const iamPolicyDetatchPolicyVersions =
  ({ deletePolicyVersion }) =>
  ({ endpoint }) =>
  ({ Arn: PolicyArn, Versions = [] }) =>
    pipe(
      tap(() => {
        assert(PolicyArn);
      }),
      () => Versions,
      filterOut(get("IsDefaultVersion")),
      map(deletePolicyVersion({ endpoint, PolicyArn }))
    )();

const iamPolicyDestroy = ({
  client,
  getById,
  detatchPolicy,
  detatchPolicyVersions,
}) =>
  client.destroy({
    preDestroy: ({ endpoint }) =>
      pipe(
        tap(detatchPolicy({ endpoint })),
        tap(detatchPolicyVersions({ endpoint }))
      ),
    pickId,
    method: "deletePolicy",
    getById,
    ignoreErrorCodes,
  });

const iamPolicyConfigDefault = ({
  name,
  namespace,
  properties: { Tags, ...otherProps },
  dependencies: {},
  config,
}) =>
  pipe(
    () => otherProps,
    omitEmptySidsIn("PolicyDocument"),
    defaultsDeep({
      PolicyName: name,
      Tags: buildTags({ name, namespace, config, UserTags: Tags }),
    })
  )();

const iamPolicyCannotBeDeleted = () =>
  pipe(
    get("name"),

    (name) => pipe(() => ["Amazon", "AWS"], some(isIn(name)))()
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/IAM.html
export const IAMPolicy = ({ spec, config }) =>
  pipe(
    {
      spec,
      config,
      findName: iamPolicyFindName,
      findNamespace: iamPolicyFindNamespace,
      filterPayload: iamPolicyFilterPayload,
      detatchPolicy: iamPolicyDetatchPolicy,
      configDefault: iamPolicyConfigDefault,
      cannotBeDeleted: iamPolicyCannotBeDeleted,
    },
    assign({
      iam: iamPolicyIam,
    }),
    assign({
      client: iamPolicyClient,
      fetchPolicyDocument: iamPolicyFetchPolicyDocument,
      fetchPolicyVersion: iamPolicyFetchPolicyVersion,
      deletePolicyVersion: iamPolicyDeletePolicyVersion,
    }),
    assign({
      addTargets: iamPolicyAddTargets,
      getById: iamPolicyGetById,
      detatchPolicyVersions: iamPolicyDetatchPolicyVersions,
    }),
    assign({
      getList: iamPolicyGetList,
      create: iamPolicyCreate,
      update: iamPolicyUpdate,
      destroy: iamPolicyDestroy,
    }),
    assign({
      getByName: iamPolicyGetByName,
    }),
    ({
      spec,
      findNamespace,
      getByName,
      getById,
      findName,
      create,
      update,
      destroy,
      getList,
      configDefault,
      cannotBeDeleted,
      iam,
    }) => ({
      spec,
      findId,
      findNamespace,
      getByName,
      getById,
      findName,
      create,
      update,
      destroy,
      getList,
      //findDependencies,
      configDefault,
      managedByOther: cannotBeDeleted,
      cannotBeDeleted: cannotBeDeleted,
      tagResource: tagResource({ endpoint: iam }),
      untagResource: untagResource({ endpoint: iam }),
    })
  );

export const isOurMinionIamPolicy = (item) =>
  pipe(
    () => item,
    tap(({ live }) => {
      assert(live);
    }),
    or(get("resource.readOnly"), isOurMinion)
  )();
