import assert from "node:assert";
import { append, defaultsDeep, get, identity, pick, pipe, tap } from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";
import { ignoreErrorCodes } from "./APIGatewayCommon.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/APIGateway.html

const toRequestValidatorId = ({ id, ...other }) => ({
  requestValidatorId: id,
  ...other,
});

const decorate = ({ endpoint, live }) =>
  pipe(
    tap((params) => {
      assert(live.restApiId);
    }),
    defaultsDeep({ restApiId: live.restApiId }),
    toRequestValidatorId
  );

const pickId = pipe(
  pick(["restApiId", "requestValidatorId"]),
  tap(({ restApiId, requestValidatorId }) => {
    assert(restApiId);
    assert(requestValidatorId);
  })
);

export const APIGatewayRequestValidator = ({ compare, cost }) => ({
  type: "RequestValidator",
  cost: cost.free,
  package: "api-gateway",
  client: "APIGateway",
  inferName:
    ({ dependenciesSpec: { restApi } }) =>
    ({ name }) =>
      pipe(
        tap(() => {
          assert(name);
          assert(restApi);
        }),
        () => `${restApi}::${name}`
      )(),
  findName:
    ({ lives, config }) =>
    (live) =>
      pipe(
        tap(() => {
          assert(live.restApiId);
          assert(live.name);
        }),
        () => live,
        get("restApiId"),
        lives.getById({
          type: "RestApi",
          group: "APIGateway",
          providerName: config.providerName,
        }),
        get("name"),
        tap((name) => {
          assert(name);
        }),
        append(`::${live.name}`)
      )(),
  findId: ({ config }) => pipe(get("requestValidatorId")),
  omitProperties: ["restApiId", "requestValidatorId"],
  propertiesDefault: {},
  dependencies: {
    restApi: {
      type: "RestApi",
      group: "APIGateway",
      parent: true,
      dependencyId: ({ lives, config }) => get("restApiId"),
    },
  },
  getByName: getByNameCore,
  getList: ({ client, endpoint, getById, config }) =>
    pipe(
      {
        parent: { type: "RestApi", group: "APIGateway" },
        pickKey: pipe(({ id }) => ({ restApiId: id })),
        method: "getRequestValidators",
        getParam: "items",
        config,
        decorate: pipe(
          ({ parent }) => ({ endpoint, live: { restApiId: parent.id } }),
          decorate
        ),
      },
      client.getListWithParent
    ),
  ignoreErrorCodes,
  getById: {
    method: "getRequestValidator",
    pickId,
    decorate,
  },
  create: {
    method: "createRequestValidator",
    pickCreated: ({ payload }) =>
      pipe(toRequestValidatorId, defaultsDeep(payload)),
  },
  destroy: {
    pickId,
    method: "deleteRequestValidator",
    ignoreErrorMessages: ["Cannot delete Request Validator"],
  },
  configDefault: ({
    name,
    namespace,
    properties: { ...otherProps },
    dependencies: { restApi },
    config,
  }) =>
    pipe(
      tap(() => {
        assert(restApi, "missing 'restApi' dependency");
      }),
      () => otherProps,
      defaultsDeep({
        restApiId: getField(restApi, "id"),
      })
    )(),
});
