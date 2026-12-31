import assert from "node:assert";
import {
  assign,
  defaultsDeep,
  filter,
  filterOut,
  flatMap,
  get,
  isEmpty,
  map,
  pick,
  pipe,
  switchCase,
  tap,
  tryCatch,
} from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";
import { listAll } from "../paging.js";

const pickId = pipe(
  tap(({ name, type }) => {
    assert(name);
    assert(type);
  }),
  pick(["name", "type"])
);

const decorate = ({ endpoint }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
    })
  );

const filterPayload = pipe(
  assign({ policy: pipe(get("policy"), JSON.stringify) })
);

const findName =
  () =>
  ({ name, type }) =>
    pipe(() => `${type}::${name}`)();

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/OpenSearchServerless.html
export const OpenSearchServerlessSecurityPolicy = ({ compare }) => ({
  type: "SecurityPolicy",
  package: "opensearchserverless",
  client: "OpenSearchServerless",
  propertiesDefault: {},
  omitProperties: ["id", "createdDate", "lastModifiedDate", "policyVersion"],
  inferName: findName,
  findName,
  findId: findName,
  ignoreErrorCodes: ["ResourceNotFoundException"],
  dependencies: {
    vpcEndpoints: {
      type: "VpcEndpoint",
      group: "OpenSearchServerless",
      list: true,
      dependencyIds: ({ lives, config }) =>
        pipe(
          get("policy"),
          switchCase(
            Array.isArray,
            pipe(flatMap(get("SourceVPCEs", [])), filter(Boolean)),
            []
          )
        ),
    },
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/OpenSearchServerless.html#getSecurityPolicy-property
  getById: {
    method: "getSecurityPolicy",
    getField: "securityPolicyDetail",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/OpenSearchServerless.html#listSecurityPolicies-property
  getList: ({ endpoint, getById }) =>
    pipe(
      () => ["encryption", "network"],
      flatMap(
        tryCatch(
          (type) =>
            pipe(
              () => ({
                type,
              }),
              listAll({
                list: endpoint().listSecurityPolicies,
                getParam: "securityPolicySummaries",
              }),
              map(pipe(getById({})))
            )(),
          (error) =>
            pipe(
              tap((params) => {
                assert(error);
              }),
              () => undefined
            )()
        )
      ),
      filterOut(isEmpty)
    ),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/OpenSearchServerless.html#createSecurityPolicy-property
  create: {
    filterPayload,
    method: "createSecurityPolicy",
    pickCreated: ({ payload }) => pipe(get("securityPolicyDetail")),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/OpenSearchServerless.html#updateSecurityPolicy-property
  update: {
    method: "updateSecurityPolicy",
    filterParams: ({ payload, diff, live }) =>
      pipe(() => payload, filterPayload, defaultsDeep(pickId(live)))(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/OpenSearchServerless.html#deleteSecurityPolicy-property
  destroy: {
    method: "deleteSecurityPolicy",
    pickId,
  },
  getByName: getByNameCore,
  configDefault: ({
    name,
    namespace,
    properties: { tag, ...otherProps },
    dependencies: {},
    config,
  }) => pipe(() => otherProps)(),
});
