import assert from "node:assert";
import {
  all,
  assign,
  defaultsDeep,
  eq,
  filter,
  filterOut,
  first,
  flatten,
  get,
  identity,
  isEmpty,
  map,
  objOf,
  omit,
  pick,
  pipe,
  pluck,
  replace,
  switchCase,
  tap,
  when,
} from "riocuru";
import { buildTags, replaceAccountAndRegion } from "../AwsCommon.js";
import { pickModifiable } from "../updateFields.js";
import { replaceWithName } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";

import { Tagger, assignTags } from "./FirehoseCommon.js";

const pickId = pipe(pick(["DeliveryStreamName"]));

const bucketArnToId = pipe(replace("arn:aws:s3:::", ""));

const buildArn = () =>
  pipe(
    get("DeliveryStreamName"),
    tap((arn) => {
      assert(arn);
    })
  );

// AWS does not give the options which are disabled, see decorate
const DISABLED = {
  ExtendedS3DestinationConfiguration: {
    CloudWatchLoggingOptions: { Enabled: false },
    ProcessingConfiguration: { Enabled: false },
  },
};

const addDisabled = when(
  get("ExtendedS3DestinationConfiguration"),
  defaultsDeep(DISABLED)
);

// The backup has another name in the answers of AWS
const renameBackup = when(
  get("ExtendedS3DestinationConfiguration.S3BackupDescription"),
  assign({
    ExtendedS3DestinationConfiguration: pipe(
      get("ExtendedS3DestinationConfiguration"),
      ({ S3BackupDescription, ...other }) => ({
        S3BackupConfiguration: S3BackupDescription,
        ...other,
      })
    ),
  })
);

const toExtendedS3Update = ({ S3BackupConfiguration, ...other }) => ({
  ...other,
  S3BackupUpdate: S3BackupConfiguration,
});

const toHttpEndpointUpdate = ({ S3Configuration, ...other }) => ({
  ...other,
  S3Update: S3Configuration,
});

const toDestinationUpdate = pipe(
  pickModifiable({
    name: "Firehose delivery stream",
    modifiable: [
      "ExtendedS3DestinationConfiguration",
      "HttpEndpointDestinationConfiguration",
    ],
  }),
  renameBackup,
  all({
    ExtendedS3DestinationUpdate: pipe(
      get("ExtendedS3DestinationConfiguration"),
      when(Boolean, toExtendedS3Update)
    ),
    HttpEndpointDestinationUpdate: pipe(
      get("HttpEndpointDestinationConfiguration"),
      when(Boolean, toHttpEndpointUpdate)
    ),
  })
);

const toUpdateDestination = pipe(
  all({
    destination: toDestinationUpdate,
    live: get("live"),
  }),
  ({ destination, live }) => ({
    ...destination,
    DeliveryStreamName: live.DeliveryStreamName,
    CurrentDeliveryStreamVersionId: live.VersionId,
    DestinationId: live.DestinationId,
  }),
  filterOut(isEmpty)
);

const decorate =
  ({ endpoint }) =>
  ({ Destinations, ...other }) =>
    pipe(
      () => Destinations,
      first,
      when(
        get("HttpEndpointDestinationDescription"),
        assign({
          HttpEndpointDestinationConfiguration: pipe(
            get("HttpEndpointDestinationDescription"),
            ({ S3DestinationDescription, ...other }) => ({
              ...other,
              S3Configuration: S3DestinationDescription,
            })
          ),
        })
      ),
      omit(["HttpEndpointDestinationDescription"]),
      ({ ExtendedS3DestinationDescription, ...other }) => ({
        ...other,
        ExtendedS3DestinationConfiguration: ExtendedS3DestinationDescription,
      }),
      when(
        eq(
          get(
            "ExtendedS3DestinationConfiguration.CloudWatchLoggingOptions.Enabled"
          ),
          false
        ),
        omit(["ExtendedS3DestinationConfiguration.CloudWatchLoggingOptions"])
      ),
      when(
        eq(
          get(
            "ExtendedS3DestinationConfiguration.ProcessingConfiguration.Enabled"
          ),
          false
        ),
        omit(["ExtendedS3DestinationConfiguration.ProcessingConfiguration"])
      ),
      (Destination) => ({ ...other, ...Destination }),
      assignTags({ endpoint })
    )();

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Firehose.html
export const FirehoseDeliveryStream = ({ compare }) => ({
  type: "DeliveryStream",
  package: "firehose",
  client: "Firehose",
  inferName: () => get("DeliveryStreamName"),
  findName: () => pipe(get("DeliveryStreamName")),
  findId: () => pipe(get("DeliveryStreamARN")),
  propertiesDefault: {},
  compare: compare({
    filterLive: () => addDisabled,
    // The access key is never given back
    filterAll: () =>
      pipe(
        renameBackup,
        omit([
          "HttpEndpointDestinationConfiguration.EndpointConfiguration.AccessKey",
        ])
      ),
  }),
  omitProperties: [
    "CreateTimestamp",
    "DeliveryStreamARN",
    "DeliveryStreamStatus",
    "HasMoreDestinations",
    "VersionId",
    "LastUpdateTimestamp",
    "DeliveryStreamEncryptionConfiguration",
    "DestinationId",
  ],
  // It has another name in the answers of AWS
  omitPropertiesDiff: ["DeliveryStreamEncryptionConfigurationInput"],
  filterLive: ({ lives, providerConfig }) =>
    pipe(
      when(
        get("HttpEndpointDestinationConfiguration"),
        assign({
          HttpEndpointDestinationConfiguration: pipe(
            get("HttpEndpointDestinationConfiguration"),
            assign({
              RoleARN: pipe(
                get("RoleARN"),
                replaceWithName({
                  groupType: "IAM::Role",
                  path: "id",
                  providerConfig,
                  lives,
                })
              ),
              S3Configuration: pipe(
                get("S3Configuration"),
                assign({
                  RoleARN: pipe(
                    get("RoleARN"),
                    replaceWithName({
                      groupType: "IAM::Role",
                      path: "id",
                      providerConfig,
                      lives,
                    })
                  ),
                })
              ),
            })
          ),
        })
      ),
      when(
        get("ExtendedS3DestinationConfiguration"),
        assign({
          ExtendedS3DestinationConfiguration: pipe(
            get("ExtendedS3DestinationConfiguration"),
            assign({
              BucketARN: pipe(
                get("BucketARN"),
                replaceAccountAndRegion({ lives, providerConfig })
              ),
            }),
            when(
              get("ProcessingConfiguration"),
              assign({
                ProcessingConfiguration: pipe(
                  get("ProcessingConfiguration"),
                  assign({
                    Processors: pipe(
                      get("Processors"),
                      map(
                        assign({
                          Parameters: pipe(
                            get("Parameters"),
                            map(
                              pipe(
                                switchCase(
                                  eq(get("ParameterName"), "LambdaArn"),
                                  assign({
                                    ParameterValue: pipe(
                                      get("ParameterValue"),
                                      replaceWithName({
                                        groupType: "Lambda::Function",
                                        path: "id",
                                        providerConfig,
                                        lives,
                                      })
                                    ),
                                  }),
                                  eq(get("ParameterName"), "RoleArn"),
                                  assign({
                                    ParameterValue: pipe(
                                      get("ParameterValue"),
                                      replaceWithName({
                                        groupType: "IAM::Role",
                                        path: "id",
                                        providerConfig,
                                        lives,
                                      })
                                    ),
                                  }),
                                  identity
                                )
                              )
                            )
                          ),
                        })
                      )
                    ),
                  })
                ),
              })
            ),
            assign({
              RoleARN: pipe(
                get("RoleARN"),
                replaceWithName({
                  groupType: "IAM::Role",
                  path: "id",
                  providerConfig,
                  lives,
                })
              ),
            }),
            when(
              get("S3BackupDescription"),
              assign({
                S3BackupDescription: pipe(
                  get("S3BackupDescription"),
                  when(
                    get("RoleARN"),
                    assign({
                      RoleARN: pipe(
                        get("RoleARN"),
                        replaceWithName({
                          groupType: "IAM::Role",
                          path: "id",
                          providerConfig,
                          lives,
                        })
                      ),
                    })
                  )
                ),
              })
            )
          ),
        })
      ),
      omit(["S3DestinationDescription"])
    ),
  dependencies: {
    kinesisStream: {
      type: "Stream",
      group: "Kinesis",
      dependencyId: ({ lives, config }) => get("TODO"),
    },
    s3BucketDestination: {
      type: "Bucket",
      group: "S3",
      dependencyId: ({ lives, config }) =>
        pipe(get("S3DestinationDescription.BucketARN", ""), bucketArnToId),
    },
    s3BucketBackup: {
      type: "Bucket",
      group: "S3",
      dependencyId: ({ lives, config }) =>
        pipe(
          get(
            "ExtendedS3DestinationDescription.S3BackupDescription.BucketARN",
            ""
          ),
          bucketArnToId
        ),
    },
    kmsKey: {
      type: "Key",
      group: "KMS",
      dependencyIds: () => get("DeliveryStreamEncryptionConfiguration.KeyARN"),
    },
    lambdaFunctions: {
      type: "Function",
      group: "Lambda",
      list: true,
      dependencyIds: ({ lives, config }) =>
        pipe(
          get(
            "ExtendedS3DestinationConfiguration.ProcessingConfiguration.Processors"
          ),
          pluck("Parameters"),
          flatten,
          filter(eq(get("ParameterName"), "LambdaArn")),
          pluck("ParameterValue"),
          map(replace(":$LATEST", ""))
        ),
    },
    cloudWatchLogStreams: {
      type: "LogStream",
      group: "CloudWatchLogs",
      list: true,
      dependencyIds: ({ lives, config }) =>
        pipe(
          get("ExtendedS3DestinationDescription"),
          pluck("CloudWatchLoggingOptions"),
          filterOut(isEmpty),
          map(
            pipe(
              tap(({ LogGroupName, LogStreamName }) => {
                assert(LogGroupName);
                assert(LogStreamName);
              }),
              ({ LogGroupName, LogStreamName }) =>
                `${LogGroupName}::${LogStreamName}`,
              lives.getByName({
                providerName: config.providerName,
                type: "LogStream",
                group: "CloudWatchLogs",
              }),
              get("id")
            )
          )
        ),
    },
    //TODO
    cloudWatchLogStreamLogError: {
      type: "LogStream",
      group: "CloudWatchLogs",
    },
    roles: {
      type: "Role",
      group: "IAM",
      list: true,
      dependencyIds:
        ({ lives, config }) =>
        (live) =>
          pipe(
            () => [
              "HttpEndpointDestinationConfiguration.RoleARN",
              "S3DestinationDescription.RoleARN",
            ],
            map((path) => pipe(live, get(path))),
            filterOut(isEmpty)
          )(),
    },
    // TODO Redshift
    // TODO  OpenSearch
  },
  ignoreErrorCodes: ["ResourceNotFoundException"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Firehose.html#describeDeliveryStream-property
  getById: {
    method: "describeDeliveryStream",
    pickId,
    getField: "DeliveryStreamDescription",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Firehose.html#listDeliveryStreams-property
  getList: {
    method: "listDeliveryStreams",
    getParam: "DeliveryStreamNames",
    decorate: ({ getById }) => pipe(objOf("DeliveryStreamName"), getById),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Firehose.html#createDeliveryStream-property
  create: {
    method: "createDeliveryStream",
    pickCreated: ({ payload }) => pipe(() => payload),
    isInstanceUp: eq(get("DeliveryStreamStatus"), "ACTIVE"),
    getErrorMessage: get("FailureDescription", "error"),
    shouldRetryOnExceptionMessages: [
      "S3 Bucket",
      "Firehose is unable to assume role",
    ],
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Firehose.html#updateDestination-property
  update: {
    method: "updateDestination",
    filterParams: toUpdateDestination,
    isInstanceUp: eq(get("DeliveryStreamStatus"), "ACTIVE"),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Firehose.html#deleteDeliveryStream-property
  destroy: {
    method: "deleteDeliveryStream",
    pickId,
    // AllowForceDelete ?
  },
  getByName: ({ getList, endpoint, getById }) =>
    pipe(({ name }) => ({ DeliveryStreamName: name }), getById({})),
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
    dependencies: { kinesisStream, s3BucketDestination, kmsKey },
    config,
  }) =>
    pipe(
      () => otherProps,
      defaultsDeep({
        Tags: buildTags({ name, config, namespace, UserTags: Tags }),
      }),
      when(
        () => kmsKey,
        defaultsDeep({
          DeliveryStreamEncryptionConfiguration: {
            KeyARN: getField(kmsKey, "Arn"),
          },
        })
      )
    )(),
});
