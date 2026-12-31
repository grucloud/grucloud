import assert from "node:assert";
import {
  applyTo,
  assign,
  defaultsDeep,
  eq,
  evolve,
  flatMap,
  get,
  isEmpty,
  map,
  not,
  objOf,
  pick,
  pipe,
  switchCase,
  tap,
  tryCatch,
  unless,
} from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";

import { buildTags } from "../AwsCommon.js";

import { Tagger } from "./OrganisationsCommon.js";
import { listAll } from "../paging.js";

const pickId = pipe(pick(["PolicyId"]));

const buildArn = () => pipe(get("PolicyId"));

const stringifyContent = evolve({
  Content: JSON.stringify,
});

const cannotBeDeleted = () => pipe(eq(get("AwsManaged"), true));

const decorate = ({ endpoint }) =>
  pipe(
    ({ PolicySummary, ...other }) => ({ ...other, ...PolicySummary }),
    ({ Id, ...other }) => ({ PolicyId: Id, ...other }),
    tap(({ Content }) => {
      assert(Content);
    }),
    evolve({
      Content: JSON.parse,
    }),
    unless(
      get("AwsManaged"),
      assign({
        Tags: pipe(
          ({ PolicyId }) => ({ ResourceId: PolicyId }),
          endpoint().listTagsForResource,
          get("Tags")
        ),
      })
    )
  );

const POLICY_TYPES = [
  "SERVICE_CONTROL_POLICY",
  "TAG_POLICY",
  "BACKUP_POLICY",
  "AISERVICES_OPT_OUT_POLICY",
];

// AWS soon refuses the requests to list the policies, gc then waits 30 seconds:
// none is sent for an account without an organization.
const hasOrganisation =
  ({ providerName }) =>
  ({ lives }) =>
    pipe(
      { type: "Organisation", group: "Organisations", providerName },
      lives.getByType,
      applyTo(),
      not(isEmpty)
    );

export const OrganisationsPolicy = ({}) => ({
  type: "Policy",
  dependsOnList: ["Organisations::Organisation"],
  package: "organizations",
  client: "Organizations",
  ignoreErrorCodes: ["PolicyNotFoundException"],
  inferName: () =>
    pipe(
      get("Name"),
      tap((name) => {
        assert(name);
      })
    ),
  findName: () =>
    pipe(
      get("Name"),
      tap((name) => {
        assert(name);
      })
    ),
  findId: () =>
    pipe(
      get("PolicyId"),
      tap((id) => {
        assert(id);
      })
    ),
  omitProperties: ["Arn", "PolicyId", "AwsManaged"],
  managedByOther: cannotBeDeleted,
  cannotBeDeleted,
  getByName: getByNameCore,
  getById: {
    method: "describePolicy",
    getField: "Policy",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Organizations.html#listPolicies-property
  getList: ({ endpoint, getById, config }) =>
    switchCase(
      hasOrganisation(config),
      pipe(
        () => POLICY_TYPES,
        flatMap(
          tryCatch(
            pipe(
              objOf("Filter"),
              listAll({ list: endpoint().listPolicies, getParam: "Policies" }),
              map(pipe(({ Id }) => ({ PolicyId: Id }), getById({})))
            ),
            //TODO
            // AccessDeniedException
            () => []
          )
        )
      ),
      []
    ),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Organizations.html#createPolicy-property
  create: {
    method: "createPolicy",
    filterPayload: pipe(stringifyContent),
    pickCreated: ({ payload }) =>
      pipe(get("Policy.PolicySummary"), ({ Id }) => ({ PolicyId: Id })),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Organizations.html#updatePolicy-property
  update: {
    method: "updatePolicy",
    filterParams: ({ payload, live }) =>
      pipe(
        () => payload,
        defaultsDeep({ PolicyId: live.PolicyId }),
        stringifyContent
      )(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Organizations.html#deletePolicy-property
  destroy: {
    method: "deletePolicy",
    pickId,
  },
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
    dependencies: {},
    config,
  }) =>
    pipe(
      () => otherProps,
      defaultsDeep({
        Tags: buildTags({
          name,
          config,
          namespace,
          UserTags: Tags,
        }),
      })
    )(),
});
