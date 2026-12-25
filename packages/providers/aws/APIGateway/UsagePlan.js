import assert from "node:assert";
import {
  all,
  applyTo,
  assign,
  callProp,
  defaultsDeep,
  get,
  isEmpty,
  isFunction,
  map,
  pipe,
  tap,
  unless,
  when,
} from "riocuru";

import { Tagger } from "./APIGatewayCommon.js";
import { buildTagsObject, getByNameCore } from "@grucloud/core/Common.js";

import { replaceWithName } from "@grucloud/core/Common.js";

const buildArn =
  ({ config }) =>
  ({ id }) =>
    `arn:${config.partition}:apigateway:${config.region}::/usageplans/${id}`;

// For gencode, apiId is a function which returns the code to write: getId with the name of the API.
const toApi = pipe(get("apiId"), when(isFunction, applyTo()));

const toKey = pipe(all([toApi, get("stage")]), callProp("join", ":"));

// AWS returns them in any order.
const sortByApi = callProp("sort", (a, b) => toKey(a).localeCompare(toKey(b)));

const pickId = pipe(({ id }) => ({ usagePlanId: id }));

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/APIGateway.html
export const UsagePlan = ({ compare }) => ({
  type: "UsagePlan",
  package: "api-gateway",
  client: "APIGateway",
  inferName: () => get("name"),
  findName: () => pipe(get("name")),
  findId: () => pipe(get("id")),
  omitProperties: ["id"],
  propertiesDefault: {},
  compare: compare({
    filterAll: () =>
      pipe(
        assign({
          apiStages: pipe(get("apiStages"), sortByApi),
        })
      ),
  }),
  filterLive: ({ lives, providerConfig }) =>
    pipe(
      assign({
        apiStages: pipe(
          get("apiStages"),
          map(
            assign({
              apiId: pipe(
                get("apiId"),
                replaceWithName({
                  groupType: "APIGateway::RestApi",
                  path: "id",
                  pathLive: "live.id",
                  providerConfig,
                  lives,
                })
              ),
            })
          ),
          sortByApi
        ),
      })
    ),
  dependencies: {
    stages: {
      type: "Stage",
      group: "APIGateway",
      list: true,
      dependencyIds: ({ lives, config }) =>
        pipe(
          get("apiStages"),
          map(({ apiId, stage }) =>
            pipe(
              () =>
                `arn:${config.partition}:apigateway:${config.region}::/restapis/${apiId}/stages/${stage}`,
              lives.getById({
                type: "Stage",
                group: "APIGateway",
                providerName: config.providerName,
              }),
              get("id")
            )()
          )
        ),
    },
  },
  ignoreErrorCodes: ["NotFoundException"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/APIGateway.html#getUsagePlan-property
  getById: {
    method: "getUsagePlan",
    pickId,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/APIGateway.html#getUsagePlans-property
  getList: {
    method: "getUsagePlans",
    getParam: "items",
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/APIGateway.html#createUsagePlan-property
  create: {
    method: "createUsagePlan",
    pickCreated: ({ payload }) =>
      pipe(
        tap((params) => {
          assert(params);
        })
      ),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/APIGateway.html#updateUsagePlan-property
  update: {
    method: "updateUsagePlan",
    // TODO build patchOperations
    filterParams: ({ payload, live }) =>
      pipe(() => payload, defaultsDeep({ usagePlanId: live.id }))(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/APIGateway.html#deleteUsagePlan-property
  destroy: {
    preDestroy: ({ endpoint }) =>
      tap((live) =>
        pipe(
          () => live,
          get("apiStages"),
          map(({ apiId, stage }) => ({
            op: "remove",
            path: "/apiStages",
            value: `${apiId}:${stage}`,
          })),
          unless(
            isEmpty,
            pipe(
              (patchOperations) => ({
                usagePlanId: live.id,
                patchOperations,
              }),
              endpoint().updateUsagePlan
            )
          )
        )()
      ),
    method: "deleteUsagePlan",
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
    properties: { tags, ...otherProps },
    dependencies: {},
    config,
  }) =>
    pipe(
      () => otherProps,
      defaultsDeep({
        tags: buildTagsObject({ name, config, namespace, userTags: tags }),
      })
    )(),
});
