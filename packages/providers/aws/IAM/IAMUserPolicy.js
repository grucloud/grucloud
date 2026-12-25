import assert from "node:assert";
import { assign, defaultsDeep, get, pick, pipe, tap } from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";

import {
  ignoreErrorCodes,
  buildDependenciesPolicy,
  assignPolicyAccountAndRegion,
  omitEmptySids,
  omitEmptySidsIn,
} from "./IAMCommon.js";

const pickId = pipe(
  tap(({ PolicyName, UserName }) => {
    assert(PolicyName);
    assert(UserName);
  }),
  pick(["PolicyName", "UserName"])
);

const decorate = ({ endpoint, live }) =>
  pipe(
    tap(({ PolicyDocument }) => {
      assert(PolicyDocument);
    }),
    assign({
      PolicyDocument: pipe(
        get("PolicyDocument"),
        decodeURIComponent,
        JSON.parse,
        omitEmptySids
      ),
    })
  );

const filterPayload = pipe(
  tap(({ PolicyDocument }) => {
    assert(PolicyDocument);
  }),
  assign({ PolicyDocument: pipe(get("PolicyDocument"), JSON.stringify) })
);

const findName =
  ({ lives, config }) =>
  ({ UserName, PolicyName }) =>
    pipe(
      tap(() => {
        assert(UserName);
        assert(PolicyName);
      }),
      () => `${UserName}::${PolicyName}`
    )();

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/IAM.html
export const IAMUserPolicy = () => ({
  type: "UserPolicy",
  package: "iam",
  client: "IAM",
  propertiesDefault: {},
  omitProperties: ["UserName"],
  inferName:
    ({ dependenciesSpec: { user } }) =>
    ({ PolicyName }) =>
      pipe(
        tap((name) => {
          assert(user);
          assert(PolicyName);
        }),
        () => `${user}::${PolicyName}`
      )(),
  findName,
  findId: findName,
  ignoreErrorCodes,
  dependencies: {
    user: {
      type: "User",
      group: "IAM",
      parent: true,
      dependencyId: ({ lives, config }) =>
        pipe(
          get("UserName"),
          lives.getByName({
            type: "User",
            group: "IAM",
            providerName: config.providerName,
          }),
          get("id")
        ),
    },
    ...buildDependenciesPolicy({ policyKey: "PolicyDocument" }),
  },
  filterLive: ({ providerConfig, lives }) =>
    pipe(
      assign({
        PolicyDocument: pipe(
          get("PolicyDocument"),
          assignPolicyAccountAndRegion({ providerConfig, lives })
        ),
      })
    ),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/IAM.html#getUserPolicy-property
  getById: {
    method: "getUserPolicy",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/IAM.html#listUserPolicies-property
  getList: ({ client, endpoint, getById, config }) =>
    pipe(
      {
        parent: { type: "User", group: "IAM" },
        pickKey: pipe(
          pick(["UserName"]),
          tap(({ UserName }) => {
            assert(UserName);
          })
        ),
        method: "listUserPolicies",
        getParam: "PolicyNames",
        config,
        decorate: ({ parent }) =>
          pipe(
            (PolicyName) => ({ PolicyName, UserName: parent.UserName }),
            tap(({ UserName }) => {
              assert(UserName);
            }),
            getById({})
          ),
      },
      client.getListWithParent
    ),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/IAM.html#putUserPolicy-property
  create: {
    filterPayload,
    method: "putUserPolicy",
    pickCreated: ({ payload }) => pipe(() => payload),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/IAM.html#putUserPolicy-property
  update: {
    method: "putUserPolicy",
    filterParams: ({ payload, diff, live }) =>
      pipe(() => payload, filterPayload)(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/IAM.html#deleteUserPolicy-property
  destroy: {
    method: "deleteUserPolicy",
    pickId,
  },
  getByName: getByNameCore,
  configDefault: ({
    name,
    namespace,
    properties: { ...otherProps },
    dependencies: { user },
    config,
  }) =>
    pipe(
      tap((params) => {
        assert(user);
        assert(otherProps.PolicyDocument);
        assert(otherProps.PolicyName);
      }),
      () => otherProps,
      omitEmptySidsIn("PolicyDocument"),
      defaultsDeep({
        UserName: getField(user, "UserName"),
      })
    )(),
});
