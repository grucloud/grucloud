import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, pick, eq, map } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { buildTags } from "../AwsCommon.js";

import { Tagger } from "./LightsailCommon.js";

const buildArn = () =>
  pipe([
    get("serviceName"),
    tap((arn) => {
      assert(arn);
    }),
  ]);

const pickId = pipe([
  tap(({ serviceName }) => {
    assert(serviceName);
  }),
  pick(["serviceName"]),
]);

const decorate = ({ endpoint }) =>
  pipe([
    tap((params) => {
      assert(endpoint);
    }),
    ({ containerServiceName, ...other }) => ({
      serviceName: containerServiceName,
      ...other,
    }),
  ]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Lightsail.html
export const LightsailContainerService = () => ({
  type: "ContainerService",
  package: "lightsail",
  client: "Lightsail",
  propertiesDefault: { isDisabled: false },
  omitProperties: [
    "arn",
    "supportCode",
    "resourceType",
    "createdAt",
    "powerId",
    "state",
    "location",
    "stateDetail",
    "url",
    "principalArn",
    "privateDomainName",
    "nextDeployment",
  ],
  inferName: () => get("serviceName"),
  dependencies: {
    certificate: {
      type: "Certificate",
      group: "Lightsail",
      dependencyIds: ({ lives, config }) =>
        pipe([
          get("publicDomainNames"),
          map(
            pipe([
              lives.getByName({
                type: "Certificate",
                group: "Lightsail",
                providerName: config.providerName,
              }),
              get("id"),
              tap((id) => {
                assert(id);
              }),
            ])
          ),
        ]),
    },
  },
  findName: () =>
    pipe([
      get("serviceName"),
      tap((name) => {
        assert(name);
      }),
    ]),
  findId: () =>
    pipe([
      get("serviceName"),
      tap((id) => {
        assert(id);
      }),
    ]),
  getByName: ({ getById }) =>
    pipe([({ name }) => ({ serviceName: name }), getById({})]),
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
        tags: buildTags({
          name,
          config,
          namespace,
          UserTags: tags,
          key: "key",
          value: "value",
        }),
      }),
    ])(),

  ignoreErrorCodes: ["NotFoundException"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Lightsail.html#getContainerServices-property
  getById: {
    method: "getContainerServices",
    getField: "containerServices",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Lightsail.html#getContainerServices-property
  getList: {
    method: "getContainerServices",
    getParam: "containerServices",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Lightsail.html#createContainerService-property
  create: {
    method: "createContainerService",
    pickCreated: ({ payload }) => pipe([() => payload]),
    //pickCreated: ({ payload }) => pipe([get("containerService")]),
    isInstanceUp: pipe([eq(get("state"), "RUNNING")]),
    // isInstanceError: pipe([eq(get("Status"), "ACTION_NEEDED")]),
    // getErrorMessage: get("stateDetail.message", "error"),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Lightsail.html#updateContainerService-property
  update: {
    method: "updateContainerService",
    filterParams: ({ payload, diff, live }) => pipe([() => payload])(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Lightsail.html#deleteContainerService-property
  destroy: {
    method: "deleteContainerService",
    pickId,
  },
});
