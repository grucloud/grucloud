import assert from "node:assert";
import {
  all,
  append,
  assign,
  defaultsDeep,
  filterOut,
  flatten,
  get,
  isEmpty,
  map,
  omit,
  pick,
  pipe,
  switchCase,
  tap,
  values,
  when,
} from "riocuru";

import { omitIfEmpty } from "@grucloud/core/Common.js";

import { getByNameCore, buildTagsObject } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";
import { ignoreErrorCodes, Tagger } from "./APIGatewayCommon.js";
import { stageItems } from "./APIGatewayCost.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/APIGateway.html

const translatePropertyMap = {
  metricsEnabled: "metrics/enabled",
  dataTraceEnabled: "logging/dataTrace",
  loggingLevel: "logging/loglevel",
  throttlingBurstLimit: "throttling/burstLimit",
  throttlingRateLimit: "throttling/rateLimit",
  cachingEnabled: "caching/enabled",
  cacheTtlInSeconds: "caching/ttlInSeconds",
  cacheDataEncrypted: "caching/dataEncrypted",
  requireAuthorizationForCacheControl:
    "caching/requireAuthorizationForCacheControl",
  unauthorizedCacheControlHeaderStrategy:
    "caching/unauthorizedCacheControlHeaderStrategy",
};

const translateProperty = (property) =>
  pipe(
    () => translatePropertyMap[property],
    when(isEmpty, () => property)
  )();

const pickId = pick(["restApiId", "stageName"]);

const buildArn =
  ({ config }) =>
  ({ restApiId, stageName }) =>
    `arn:${config.partition}:apigateway:${config.region}::/restapis/${restApiId}/stages/${stageName}`;

const createPatchOperations = pipe(
  get("methodSettings", {}),
  map.entries(([path, settings]) => [
    path,
    pipe(
      () => settings,
      map.entries(([key, value]) => [
        key,
        all({
          op: "replace",
          path: () => `/${path}/${translateProperty(key)}`,
          value: () => value.toString(),
        })(),
      ]),
      values
    )(),
  ]),
  values,
  flatten
);

export const Stage = ({ compare, cost }) => ({
  type: "Stage",
  cost: cost.costOf(stageItems),
  package: "api-gateway",
  client: "APIGateway",
  // AWS accepts it in another operation, or under another name
  keepProperties: ["methodSettings"],
  inferName:
    ({ dependenciesSpec: { restApi } }) =>
    ({ stageName }) =>
      pipe(
        tap(() => {
          assert(stageName);
          assert(restApi);
        }),
        () => `${restApi}::${stageName}`
      )(),
  findName:
    ({ lives, config }) =>
    (live) =>
      pipe(
        tap(() => {
          assert(live.restApiId);
          assert(live.stageName);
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
        append(`::${live.stageName}`)
      )(),
  findId: ({ config }) => pipe(buildArn({ config })),
  omitProperties: [
    "deploymentId",
    "restApiId",
    "restApiName",
    "canarySettings.deploymentId",
  ],
  propertiesDefault: { cacheClusterEnabled: false, tracingEnabled: false },
  compare: compare({
    filterLive: () => pipe(omitIfEmpty(["methodSettings"])),
  }),
  filterLive: () =>
    pipe(
      omitIfEmpty(["methodSettings"]),
      omit(["accessLogSettings.destinationArn"])
    ),
  dependencies: {
    restApi: {
      type: "RestApi",
      group: "APIGateway",
      parent: true,
      dependencyId: ({ lives, config }) => get("restApiId"),
    },
    // deployment: {
    //   type: "Deployment",
    //   group: "APIGateway",
    //   dependencyId: ({ lives, config }) => get(""),
    // },
    account: {
      type: "Account",
      group: "APIGateway",
      excludeDefaultDependencies: true,
      dependencyId:
        ({ lives, config }) =>
        () =>
          "default",
    },
    clientCertificate: {
      type: "ClientCertificate",
      group: "APIGateway",
      dependencyId: ({ lives, config }) => pipe(get("clientCertificateId")),
    },
  },

  getByName: getByNameCore,
  getList: ({ client, endpoint, getById, config }) =>
    pipe(
      {
        parent: { type: "RestApi", group: "APIGateway" },
        pickKey: pipe(({ id }) => ({ restApiId: id })),
        method: "getStages",
        // All other apis have 'items'
        getParam: "item",
        config,
        decorate: ({ lives, parent: { id: restApiId, name: restApiName } }) =>
          defaultsDeep({ restApiId, restApiName }),
      },
      client.getListWithParent
    ),
  ignoreErrorCodes,
  getById: {
    method: "getStage",
    pickId,
  },
  create: {
    method: "createStage",
    pickCreated:
      ({ payload }) =>
      () =>
        payload,
    filterPayload: omit(["methodSettings", "accessLogSettings"]),
    shouldRetryOnExceptionMessages: [
      "Unable to complete operation due to concurrent modification. Please try again later",
    ],
    postCreate:
      ({ endpoint, payload, name }) =>
      ({ restApiId, stageName }) =>
        pipe(
          () => payload,
          all({
            methodSettings: createPatchOperations,
            clientCertificate: pipe(
              switchCase(
                get("clientCertificateId"),
                all({
                  op: "replace",
                  path: "/clientCertificateId",
                  value: get("clientCertificateId"),
                }),
                undefined
              )
            ),
          }),
          ({ methodSettings, clientCertificate }) => [
            ...methodSettings,
            clientCertificate,
          ],
          filterOut(isEmpty),
          (patchOperations) => ({
            restApiId,
            stageName,
            patchOperations,
          }),
          endpoint().updateStage
        )(),
  },
  update: {
    pickId,
    method: "updateStage",
    filterParams: ({ payload, live, diff }) =>
      pipe(
        () => live,
        pick(["restApiId", "stageName"]),
        assign({
          patchOperations: pipe(() => payload, createPatchOperations),
        })
      )(),
  },
  destroy: {
    pickId,
    method: "deleteStage",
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
    properties: { tags, ...otherProps },
    dependencies: { restApi, clientCertificate },
    config,
  }) =>
    pipe(
      tap(() => {
        assert(restApi, "missing 'restApi' dependency");
      }),
      () => otherProps,
      defaultsDeep({
        restApiId: getField(restApi, "id"),
        deploymentId: getField(restApi, "deployments[0].id"),
        tags: buildTagsObject({ config, namespace, userTags: tags }),
      }),
      when(
        () => clientCertificate,
        defaultsDeep({
          clientCertificateId: getField(
            clientCertificate,
            "clientCertificateId"
          ),
        })
      ),
      when(
        get("canarySettings"),
        defaultsDeep({
          canarySettings: {
            deploymentId: getField(restApi, "deployments[0].id"),
          },
        })
      )
    )(),
});
