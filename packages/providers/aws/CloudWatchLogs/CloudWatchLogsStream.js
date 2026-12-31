import assert from "node:assert";
import {
  all,
  append,
  defaultsDeep,
  find,
  get,
  map,
  or,
  pick,
  pipe,
  prepend,
  some,
  switchCase,
  tap,
  split,
} from "riocuru";
import { getByNameCore, isPartOf } from "@grucloud/core/Common.js";

import { LogGroupNameManagedByOther } from "./CloudWatchLogsCommon.js";

const LogStreamNameManagedByOther = [
  "eni-",
  "log_stream_created_by_aws_to_validate_log_delivery_subscriptions",
];
const findId = () => pipe(get("arn"));

const logGroupNameFromArn = pipe(get("arn"), split(":"), (arr) => arr[6]);

const logStreamNameFromArn = pipe(
  get("arn"),
  split(":"),
  (arr) => arr[8],
  tap((logStreamName) => {
    assert(logStreamName);
  })
);

const managedByOther = () =>
  pipe(
    or(
      ({ logStreamName }) =>
        pipe(
          () => LogStreamNameManagedByOther,
          some(isPartOf(logStreamName))
        )(),
      ({ arn }) =>
        pipe(
          () => LogGroupNameManagedByOther,
          map(prepend("log-group:")),
          some(isPartOf(arn))
        )()
    )
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CloudWatchLogs.html
export const CloudWatchLogsStream = ({ compare }) => ({
  type: "LogStream",
  package: "cloudwatch-logs",
  client: "CloudWatchLogs",
  ignoreErrorCodes: ["ResourceNotFoundException"],
  omitProperties: [],
  managedByOther,
  inferName:
    ({ dependenciesSpec: { cloudWatchLogGroup } }) =>
    ({ logStreamName }) =>
      pipe(
        tap((params) => {
          assert(cloudWatchLogGroup);
          assert(logStreamName);
        }),
        () => `${cloudWatchLogGroup}::${logStreamName}`
      )(),
  findName:
    ({ lives }) =>
    (live) =>
      pipe(
        () => live,
        logGroupNameFromArn,
        append(`::${live.logStreamName}`)
      )(),
  findId,
  ignoreResource: () => () => true,
  compare: compare({
    filterAll: () => pipe(pick([])),
  }),
  filterLive: () => pipe(pick(["logStreamName"])),
  dependencies: {
    cloudWatchLogGroup: {
      type: "LogGroup",
      group: "CloudWatchLogs",
      parent: true,
      dependencyId:
        ({ lives, config }) =>
        (live) =>
          pipe(
            lives.getByType({
              providerName: config.providerName,
              type: "LogGroup",
              group: "CloudWatchLogs",
            }),
            find(pipe(({ id }) => live.arn.includes(id))),
            get("id")
          )(),
    },
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CloudWatchLogs.html#describeLogStreams-property
  getById: {
    method: "describeLogStreams",
    getField: "logStreams",
    pickId: pipe(
      switchCase(
        get("arn"),
        all({
          logGroupName: pipe(logGroupNameFromArn),
          logStreamNamePrefix: pipe(logStreamNameFromArn),
        }),
        all({
          logGroupName: get("logGroupName"),
          logStreamNamePrefix: get("logStreamName"),
        })
      )
    ),
  },
  getList: ({ client, endpoint, getById, config }) =>
    pipe(
      {
        parent: { type: "LogGroup", group: "CloudWatchLogs" },
        pickKey: pipe(pick(["logGroupName"])),
        method: "describeLogStreams",
        getParam: "logStreams",
        // There may be many of them, and they are all ignored
        paging: [],
        config,
      },
      client.getListWithParent
    ),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CloudWatchLogs.html#createLogStream-property
  create: {
    method: "createLogStream",
    pickCreated: ({ payload }) => pipe(() => payload),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CloudWatchLogs.html#deleteLogStream-property
  destroy: {
    method: "deleteLogStream",
    pickId: pipe(
      all({
        logGroupName: pipe(logGroupNameFromArn),
        logStreamName: pipe(logStreamNameFromArn),
      })
    ),
  },
  getByName: getByNameCore,
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    dependencies: { cloudWatchLogGroup },
    config,
  }) =>
    pipe(
      tap((params) => {
        assert(cloudWatchLogGroup);
      }),
      () => otherProps,
      defaultsDeep({
        logGroupName: cloudWatchLogGroup.config.logGroupName,
      })
    )(),
});
