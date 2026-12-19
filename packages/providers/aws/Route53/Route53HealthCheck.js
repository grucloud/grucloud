import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, eq, switchCase, assign } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, prepend, includes, when } = rubicoX;
import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";

import { buildTags, getNewCallerReference } from "../AwsCommon.js";
import { Tagger } from "./Route53Common.js";

const ResourceType = "healthcheck";

const buildArn = () =>
  pipe([
    get("Id"),
    tap((arn) => {
      assert(arn);
    }),
  ]);

const assignArn = ({ config }) =>
  pipe([
    assign({
      Arn: pipe([
        tap(({ Id }) => {
          assert(Id);
        }),
        ({ Id }) => `arn:${config.partition}:route53:::healthcheck/${Id}`,
      ]),
    }),
  ]);
const pickId = pipe([({ Id }) => ({ HealthCheckId: Id })]);

const decorate = ({ endpoint, config, getById }) =>
  pipe([
    getById,
    assign({
      Tags: pipe([
        ({ Id }) => ({ ResourceId: Id, ResourceType: "healthcheck" }),
        endpoint().listTagsForResource,
        get("ResourceTagSet.Tags"),
      ]),
    }),
    assignArn({ config }),
  ]);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53.html
export const Route53HealthCheck = ({ compare }) => ({
  type: "HealthCheck",
  package: "route-53",
  client: "Route53",
  inferName:
    ({ dependenciesSpec: { routingControl } }) =>
    (properties) =>
      pipe([
        () => properties,
        get("HealthCheckConfig"),
        switchCase([
          ({ Type }) =>
            pipe([
              () => [
                "HTTP",
                "HTTPS",
                "HTTP_STR_MATCH",
                "HTTPS_STR_MATCH",
                "TCP",
              ],
              includes(Type),
            ])(),
          ({ Type, FullyQualifiedDomainName, IPAddress }) =>
            `heathcheck::${Type}::${FullyQualifiedDomainName || IPAddress}`,
          //TODO
          eq(get("Type"), "CALCULATED"),
          pipe([get("ResourcePath"), prepend("heathcheck::CALCULATED::")]),
          eq(get("Type"), "CLOUDWATCH_METRIC"),
          pipe([
            get("AlarmIdentifier.Name"),
            prepend("heathcheck::CLOUDWATCH_METRIC::"),
          ]),
          eq(get("Type"), "RECOVERY_CONTROL"),
          () => `heathcheck::RECOVERY_CONTROL::${routingControl}`,
        ]),
      ])(),
  findName:
    ({ lives, config }) =>
    (live) =>
      pipe([
        () => live,
        get("HealthCheckConfig"),
        switchCase([
          ({ Type }) =>
            pipe([
              () => [
                "HTTP",
                "HTTPS",
                "HTTP_STR_MATCH",
                "HTTPS_STR_MATCH",
                "TCP",
              ],
              includes(Type),
            ])(),
          ({ Type, FullyQualifiedDomainName, IPAddress }) =>
            `heathcheck::${Type}::${FullyQualifiedDomainName || IPAddress}`,
          //TODO
          eq(get("Type"), "CALCULATED"),
          pipe([get("ResourcePath"), prepend("heathcheck::CALCULATED::")]),
          eq(get("Type"), "CLOUDWATCH_METRIC"),
          pipe([
            get("AlarmIdentifier.Name"),
            prepend("heathcheck::CLOUDWATCH_METRIC::"),
          ]),
          eq(get("Type"), "RECOVERY_CONTROL"),
          pipe([
            get("RoutingControlArn"),
            lives.getById({
              type: "RoutingControl",
              group: "Route53RecoveryControlConfig",
              config: config.providerName,
            }),
            get("name"),
            prepend("heathcheck::RECOVERY_CONTROL::"),
          ]),
        ]),
        tap((params) => {
          assert(true);
        }),
      ])(),
  findId: () => pipe([get("Id")]),
  dependencies: {
    cloudWatchAlarm: {
      type: "MetricAlarm",
      group: "CloudWatch",
      dependencyId: ({ lives, config }) =>
        pipe([
          get("HealthCheckConfig.AlarmIdentifier.Name"),
          lives.getByName({
            type: "MetricAlarm",
            group: "CloudWatch",
            config: config.providerName,
          }),
          get("id"),
        ]),
    },
    routingControl: {
      type: "RoutingControl",
      group: "Route53RecoveryControlConfig",
      dependencyId: ({ lives, config }) =>
        get("HealthCheckConfig.RoutingControlArn"),
    },
  },
  compare: compare({
    filterTarget: () => pipe([() => ({})]),
    filterLive: () => pipe([() => ({})]),
  }),
  propertiesDefault: {
    HealthCheckConfig: {
      Inverted: false,
      Disabled: false,
    },
  },
  omitProperties: [
    "Arn",
    "Id",
    "CallerReference",
    "LinkedService",
    "HealthCheckConfig.RoutingControlArn",
    "HealthCheckVersion",
  ],
  ignoreErrorCodes: ["NoSuchHealthCheck"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53.html#getHealthCheck-property
  getById: {
    method: "getHealthCheck",
    getField: "HealthCheck",
    pickId,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53.html#listHealthChecks-property
  getList: {
    method: "listHealthChecks",
    getParam: "HealthChecks",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53.html#createHealthCheck-property
  create: {
    method: "createHealthCheck",
    pickCreated: ({ payload }) => pipe([get("HealthCheck")]),
    postCreate: ({ endpoint, payload: { Tags } }) =>
      pipe([
        ({ Id }) => ({ ResourceId: Id, AddTags: Tags, ResourceType }),
        endpoint().changeTagsForResource,
      ]),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53.html#updateHealthCheck-property
  update: {
    method: "updateHealthCheck",
    filterParams: ({ payload, live }) =>
      pipe([() => payload, omit(["Tags"]), defaultsDeep(pickId(live))])(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Route53.html#deleteHealthCheck-property
  destroy: { method: "deleteHealthCheck", pickId },
  getByName: getByNameCore,
  tagger: ({ config }) =>
    Tagger({
      buildArn: buildArn({ config }),
      additionalParams: pipe([() => ({ ResourceType })]),
    }),
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    dependencies: { routingControl },
    config,
  }) =>
    pipe([
      () => otherProps,
      defaultsDeep({
        CallerReference: getNewCallerReference(),
        Tags: buildTags({ name, config, namespace, UserTags: Tags }),
      }),
      when(
        () => routingControl,
        defaultsDeep({
          HealthCheckConfig: {
            RoutingControlArn: getField(routingControl, "RoutingControlArn"),
          },
        })
      ),
    ])(),
});
