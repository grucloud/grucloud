import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, pick } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, append } = rubicoX;

import { getByNameCore, omitIfEmpty } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";

import { ignoreErrorCodes } from "./ApiGatewayV2Common.js";

const pickId = pipe([
  tap(({ ApiId, RouteId, RouteResponseId }) => {
    assert(ApiId);
    assert(RouteId);
    assert(RouteResponseId);
  }),
  pick(["ApiId", "RouteId", "RouteResponseId"]),
]);

const decorate = ({ endpoint, live }) =>
  pipe([
    tap((params) => {
      assert(live.ApiId);
      assert(live.RouteId);
    }),
    defaultsDeep({ ApiId: live.ApiId, RouteId: live.RouteId }),
    omitIfEmpty(["ResponseModels"]),
  ]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ApiGatewayV2.html
export const ApiGatewayV2RouteResponse = ({}) => ({
  type: "RouteResponse",
  package: "apigatewayv2",
  client: "ApiGatewayV2",
  inferName:
    ({ dependenciesSpec: { route } }) =>
    ({ RouteResponseKey }) =>
      pipe([
        tap(() => {
          assert(route);
          assert(RouteResponseKey);
        }),
        () => `${route}::${RouteResponseKey}`,
      ])(),
  findName:
    ({ lives, config }) =>
    ({ RouteResponseKey, RouteId }) =>
      pipe([
        tap(() => {
          assert(RouteId);
          assert(RouteResponseKey);
        }),
        () => RouteId,
        lives.getById({
          type: "Route",
          group: "ApiGatewayV2",
          providerName: config.providerName,
        }),
        get("name", RouteId),
        append(`::${RouteResponseKey}`),
      ])(),
  findId: () =>
    pipe([
      get("RouteResponseId"),
      tap((id) => {
        assert(id);
      }),
    ]),
  ignoreErrorCodes,
  propertiesDefault: {},
  omitProperties: ["ApiId", "RouteId", "RouteResponseId"],
  dependencies: {
    route: {
      type: "Route",
      group: "ApiGatewayV2",
      parent: true,
      dependencyId: () =>
        pipe([
          tap((RouteId) => {
            assert(RouteId);
          }),
          get("RouteId"),
          tap((RouteId) => {
            assert(RouteId);
          }),
        ]),
    },
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ApiGatewayV2.html#getRouteResponse-property
  getById: {
    method: "getRouteResponse",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ApiGatewayV2.html#getRouteResponses-property
  getList: ({ client, endpoint, getById, config }) =>
    pipe([
      () =>
        client.getListWithParent({
          parent: { type: "Route", group: "ApiGatewayV2" },
          pickKey: pipe([
            pick(["ApiId", "RouteId"]),
            tap(({ ApiId, RouteId }) => {
              assert(ApiId);
              assert(RouteId);
            }),
          ]),
          method: "getRouteResponses",
          getParam: "Items",
          config,
          decorate:
            ({ parent }) =>
            (live) =>
              pipe([() => live, decorate({ endpoint, live: parent })])(),
        }),
    ])(),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ApiGatewayV2.html#createRouteResponse-property
  create: {
    method: "createRouteResponse",
    pickCreated: ({ payload }) => pipe([defaultsDeep(payload)]),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ApiGatewayV2.html#updateRouteResponse-property
  update: {
    method: "updateRouteResponse",
    filterParams: ({ payload, diff, live }) =>
      pipe([() => payload, defaultsDeep(pickId(live))])(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ApiGatewayV2.html#deleteRouteResponse-property
  destroy: {
    method: "deleteRouteResponse",
    pickId,
  },
  getByName: getByNameCore,
  configDefault: ({
    name,
    namespace,
    properties: { ...otherProps },
    dependencies: { route },
    config,
  }) =>
    pipe([
      tap(() => {
        assert(route);
      }),
      () => otherProps,
      defaultsDeep({
        ApiId: getField(route, "ApiId"),
        RouteId: getField(route, "RouteId"),
      }),
    ])(),
});
