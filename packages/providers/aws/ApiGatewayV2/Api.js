import assert from "node:assert";
import {
  assign,
  defaultsDeep,
  eq,
  first,
  get,
  identity,
  omit,
  pick,
  pipe,
  switchCase,
  tap,
  when,
} from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";
import { buildTagsObject } from "@grucloud/core/Common.js";

import { Tagger, ignoreErrorCodes } from "./ApiGatewayV2Common.js";
import { replaceAccountAndRegion } from "../AwsCommon.js";

const buildArn = () =>
  pipe(
    get("Arn"),
    tap((arn) => {
      assert(arn);
    })
  );

const assignArn = ({ config }) =>
  pipe(
    assign({
      Arn: pipe(
        tap(({ ApiId }) => {
          assert(ApiId);
        }),
        ({ ApiId }) =>
          `arn:${config.partition}:apigateway:${config.region}::/apis/${ApiId}`
      ),
    })
  );

const assignArnV2 = ({ config }) =>
  pipe(
    assign({
      ArnV2: pipe(
        tap(({ ApiId }) => {
          assert(ApiId);
        }),
        ({ ApiId }) =>
          `arn:${config.partition}:execute-api:${
            config.region
          }:${config.accountId()}:${ApiId}`
      ),
    })
  );

const assignEndpoint = ({ config }) =>
  pipe(
    assign({
      Endpoint: pipe(
        tap(({ ApiId }) => {
          assert(ApiId);
        }),
        ({ ApiId }) => `${ApiId}.execute-api.${config.region}.amazonaws.com`
      ),
    })
  );

const pickId = pipe(
  tap(({ ApiId }) => {
    assert(ApiId);
  }),
  pick(["ApiId"])
);

const decorate = ({ endpoint, config }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
    }),
    assignArn({ config }),
    assignArnV2({ config }),
    assignEndpoint({ config }),
    (live) =>
      pipe(
        () => live,
        pickId,
        endpoint().getIntegrations,
        get("Items"),
        first,
        switchCase(
          get("ApiGatewayManaged"),
          pipe(
            get("IntegrationUri"),
            tap((IntegrationUri) => {
              assert(IntegrationUri);
            }),
            (Target) => ({ ...live, Target })
          ),
          () => live
        )
      )()
  );

// Not in propertiesDefault, which is sent to AWS: "CorsConfiguration" would be added to all the APIs
const omitFalse = (path) => when(eq(get(path), false), omit([path]));

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ApiGatewayV2.html
export const ApiGatewayV2Api = () => ({
  type: "Api",
  package: "apigatewayv2",
  client: "ApiGatewayV2",
  inferName: () => get("Name"),
  findName: () =>
    pipe(
      get("Name"),
      tap((name) => {
        assert(name);
      })
    ),
  findId: ({ config }) =>
    pipe(
      get("ApiId"),
      tap((ApiId) => {
        assert(ApiId);
      })
    ),
  ignoreErrorCodes,
  omitProperties: [
    "Arn",
    "ArnV2",
    "Endpoint",
    "ApiEndpoint",
    "ApiId",
    "CreatedDate",
    "AccessLogSettings.DestinationArn",
    "Version",
  ],
  propertiesDefault: {
    Version: "1.0",
    ProtocolType: "HTTP",
    ApiKeySelectionExpression: "$request.header.x-api-key",
    RouteSelectionExpression: "$request.method $request.path",
    DisableExecuteApiEndpoint: false,
    IpAddressType: "ipv4",
  },
  filterLive: ({ lives, providerConfig }) =>
    pipe(
      omitFalse("CorsConfiguration.AllowCredentials"),
      omitFalse("DisableSchemaValidation"),
      when(
        get("Target"),
        assign({
          Target: pipe(
            get("Target"),
            replaceAccountAndRegion({ lives, providerConfig })
          ),
        })
      )
    ),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ApiGatewayV2.html#getApi-property
  getById: {
    method: "getApi",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ApiGatewayV2.html#getApis-property
  getList: {
    method: "getApis",
    getParam: "Items",
    decorate: get("getById"),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ApiGatewayV2.html#createApi-property
  create: {
    method: "createApi",
    pickCreated: ({ payload }) => pipe(identity),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ApiGatewayV2.html#updateApi-property
  update: {
    method: "updateApi",
    filterParams: ({ payload, diff, live }) =>
      pipe(() => payload, defaultsDeep(pickId(live)))(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ApiGatewayV2.html#deleteApi-property
  destroy: {
    method: "deleteApi",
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
    properties: { Tags, ...otherProps },
    dependencies: {},
    config,
  }) =>
    pipe(
      () => otherProps,
      defaultsDeep({
        ProtocolType: "HTTP",
        Tags: buildTagsObject({ config, namespace, name, userTags: Tags }),
      })
    )(),
});
