import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, pick, assign } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, identity } = rubicoX;

import { getByNameCore } from "@grucloud/core/Common.js";
import { buildTagsObject } from "@grucloud/core/Common.js";
import { ignoreErrorCodes, Tagger } from "./APIGatewayCommon.js";

const findName = () =>
  pipe([
    get("description"),
    tap((description) => {
      assert(description);
    }),
  ]);

const findId = () =>
  pipe([
    get("clientCertificateId"),
    tap((clientCertificateId) => {
      assert(clientCertificateId);
    }),
  ]);

const pickId = pipe([
  tap(({ clientCertificateId }) => {
    assert(clientCertificateId);
  }),
  pick(["clientCertificateId"]),
]);

const buildArn = () =>
  pipe([
    get("arn"),
    tap((arn) => {
      assert(arn);
    }),
  ]);

const assignArn = ({ config }) =>
  pipe([
    assign({
      arn: pipe([
        tap(({ clientCertificateId }) => {
          assert({ clientCertificateId });
        }),
        ({ clientCertificateId }) =>
          `arn:${config.partition}:apigateway:${config.region}::/clientcertificates/${clientCertificateId}`,
      ]),
    }),
  ]);

const decorate = ({ config }) =>
  pipe([
    tap((params) => {
      assert(true);
    }),
    assignArn({ config }),
  ]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/APIGateway.html
export const APIGatewayClientCertificate = ({}) => ({
  type: "ClientCertificate",
  package: "api-gateway",
  client: "APIGateway",
  inferName: findName,
  findName,
  findId,
  ignoreErrorCodes,
  omitProperties: [
    "clientCertificateId",
    "arn",
    "createdDate",
    "expirationDate",
    "pemEncodedCertificate",
  ],
  propertiesDefault: {},
  getById: {
    method: "getClientCertificate",
    pickId,
    decorate,
  },
  getList: {
    method: "getClientCertificates",
    getParam: "items",
    decorate,
  },
  create: {
    method: "generateClientCertificate",
    pickCreated: ({ payload }) => identity,
  },
  update: {
    pickId,
    method: "updateClientCertificate",
    filterParams: ({ payload, live, diff }) =>
      pipe([() => payload, defaultsDeep(pickId(live))])(),
  },
  destroy: {
    pickId,
    method: "deleteClientCertificate",
  },
  getByName: getByNameCore,
  tagger: ({ config }) =>
    Tagger({
      buildArn: buildArn({ config }),
    }),
  configDefault: ({
    name,
    namespace,
    properties: { tags, ...otherProps },
    dependencies: {},
    config,
  }) =>
    pipe([
      () => otherProps,
      defaultsDeep({
        tags: buildTagsObject({ name, config, namespace, userTags: tags }),
      }),
    ])(),
});
