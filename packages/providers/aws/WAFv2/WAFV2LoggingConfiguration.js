import assert from "node:assert";
import { getField } from "@grucloud/core/ProviderCommon.js";
import {
  assign,
  defaultsDeep,
  filterOut,
  flatMap,
  get,
  isEmpty,
  map,
  objOf,
  pick,
  pipe,
  tap,
  tryCatch,
} from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";
import { replaceAccountAndRegion } from "../AwsCommon.js";
import { listAll } from "../paging.js";

const pickId = pipe(
  tap(({ ResourceArn }) => {
    assert(ResourceArn);
  }),
  pick(["ResourceArn"])
);

const decorate = ({ endpoint, config }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
    })
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/WAFV2.html
export const WAFV2LoggingConfiguration = () => ({
  type: "LoggingConfiguration",
  package: "wafv2",
  client: "WAFV2",
  propertiesDefault: {
    LogScope: "CUSTOMER",
    LogType: "WAF_LOGS",
    ManagedByFirewallManager: false,
  },
  omitProperties: [],
  inferName:
    ({ dependenciesSpec: { webAcl } }) =>
    () =>
      pipe(
        tap((params) => {
          assert(webAcl);
        }),
        () => `${webAcl}`
      )(),
  findName:
    ({ lives, config }) =>
    ({ ResourceArn }) =>
      pipe(
        tap((params) => {
          assert(ResourceArn);
        }),
        () => ResourceArn,
        lives.getById({
          type: "WebACL",
          group: "WAFv2",
          providerName: config.providerName,
        }),
        get("name", ResourceArn)
      )(),
  findId: () =>
    pipe(
      get("ResourceArn"),
      tap((id) => {
        assert(id);
      })
    ),
  filterLive: ({ lives, providerConfig }) =>
    pipe(
      assign({
        LogDestinationConfigs: pipe(
          get("LogDestinationConfigs"),
          map(replaceAccountAndRegion({ lives, providerConfig }))
        ),
      })
    ),
  ignoreErrorCodes: ["WAFNonexistentItemException"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/WAFV2.html#getLoggingConfiguration-property
  getById: {
    method: "getLoggingConfiguration",
    getField: "LoggingConfiguration",
    pickId,
    decorate,
  },
  dependencies: {
    webAcl: {
      type: "WebACL",
      group: "WAFv2",
      pathId: "ResourceArn",
      required: true,
      dependencyId: ({ lives, config }) =>
        pipe(
          get("ResourceArn"),
          tap((id) => {
            assert(id);
          })
        ),
    },
    cloudWatchLogGroup: {
      type: "LogGroup",
      group: "CloudWatchLogs",
      list: true,
      pathId: "LogDestinationConfigs",
      dependencyIds: ({ lives, config }) => pipe(get("LogDestinationConfigs")),
    },
    firehoseDeliveryStream: {
      type: "DeliveryStream",
      group: "Firehose",
      list: true,
      pathId: "LogDestinationConfigs",
      dependencyIds: ({ lives, config }) => pipe(get("LogDestinationConfigs")),
    },
    s3Bucket: {
      type: "Bucket",
      group: "S3",
      list: true,
      pathId: "LogDestinationConfigs",
      dependencyIds: ({ lives, config }) => pipe(get("LogDestinationConfigs")),
    },
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/WAFV2.html#listLoggingConfigurations-property
  getList: ({ endpoint, getById }) =>
    pipe(
      () => ["CLOUDFRONT", "REGIONAL"],
      flatMap((Scope) =>
        tryCatch(
          pipe(
            () => ({ Scope }),
            listAll({
              list: endpoint().listLoggingConfigurations,
              getParam: "LoggingConfigurations",
              paging: [["NextMarker", "NextMarker"]],
            }),
            map(pipe(getById({})))
          ),
          (error) =>
            pipe(
              tap((params) => {
                assert(error);
              }),
              () => undefined
            )()
        )()
      ),
      filterOut(isEmpty)
    ),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/WAFV2.html#putLoggingConfiguration-property
  create: {
    method: "putLoggingConfiguration",
    filterPayload: objOf("LoggingConfiguration"),
    pickCreated: ({ payload }) => pipe(() => payload),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/WAFV2.html#putLoggingConfiguration-property
  update: {
    method: "putLoggingConfiguration",
    filterParams: pipe(get("payload"), objOf("LoggingConfiguration")),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/WAFV2.html#deleteLoggingConfiguration-property
  destroy: {
    method: "deleteLoggingConfiguration",
    pickId,
  },
  getByName: getByNameCore,
  configDefault: ({
    name,
    namespace,
    properties: { ...otherProps },
    dependencies: { webAcl },
    config,
  }) =>
    pipe(
      tap((params) => {
        assert(webAcl);
      }),
      () => otherProps,
      defaultsDeep({ ResourceArn: getField(webAcl, "ARN") })
    )(),
});
