import assert from "node:assert";
import {
  and,
  assign,
  defaultsDeep,
  eq,
  find,
  get,
  map,
  omit,
  pipe,
  tap,
  when,
} from "riocuru";

import { compareAws, replaceAccountAndRegion } from "../AwsCommon.js";
import { ElasticBeanstalkApplication } from "./ElasticBeanstalkApplication.js";
import { ElasticBeanstalkApplicationVersion } from "./ElasticBeanstalkApplicationVersion.js";
import { ElasticBeanstalkEnvironment } from "./ElasticBeanstalkEnvironment.js";

const GROUP = "ElasticBeanstalk";
const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });

export default pipe(
  () => [
    {
      type: "Application",
      Client: ElasticBeanstalkApplication,
      omitProperties: [
        "ApplicationArn",
        "DateCreated",
        "DateUpdated",
        "Versions",
      ],
      inferName: () => get("ApplicationName"),
      propertiesDefault: {},
      dependencies: {
        serviceRole: {
          type: "Role",
          group: "IAM",
          dependencyId: ({ lives, config }) =>
            get("ResourceLifecycleConfig.ServiceRole"),
        },
      },
    },
    {
      type: "ApplicationVersion",
      Client: ElasticBeanstalkApplicationVersion,
      omitProperties: [
        "ApplicationVersionArn",
        "DateCreated",
        "DateUpdated",
        "Status",
        //TODO
        //"ApplicationName",
      ],
      inferName:
        ({ dependenciesSpec: { application } }) =>
        ({ VersionLabel }) =>
          pipe(() => `${application}::${VersionLabel}`)(),
      propertiesDefault: {},
      filterLive: ({ lives, providerConfig }) =>
        pipe(
          when(
            and(
              eq(get("SourceBundle.S3Key"), "GenericSampleApplication"),
              eq(
                get("SourceBundle.S3Bucket"),
                `elasticbeanstalk-${providerConfig.region}`
              )
            ),
            omit(["SourceBundle"])
          ),
          when(
            get("SourceBundle.S3Bucket"),
            assign({
              SourceBundle: pipe(
                get("SourceBundle"),
                assign({
                  S3Bucket: pipe(
                    get("S3Bucket"),
                    replaceAccountAndRegion({ lives, providerConfig })
                  ),
                })
              ),
            })
          )
        ),
      dependencies: {
        application: {
          type: "Application",
          group: GROUP,
          parent: true,
          dependencyId: ({ lives, config }) => get("ApplicationName"),
        },
        s3Bucket: {
          type: "Bucket",
          group: "S3",
          dependencyId: ({ lives, config }) => get("SourceBundle.S3Bucket"),
        },
        s3Object: {
          type: "Object",
          group: "S3",
          dependencyId:
            ({ lives, config }) =>
            ({ SourceBundle }) =>
              pipe(
                lives.getByType({
                  type: "Object",
                  group: "S3",
                  providerName: config.providerName,
                }),
                find(
                  and(
                    eq(get("live.Bucket"), SourceBundle?.S3Bucket),
                    eq(get("live.Key"), SourceBundle?.S3Key)
                  )
                ),
                get("id")
              )(),
        },
      },
    },
    {
      type: "Environment",
      Client: ElasticBeanstalkEnvironment,
      omitProperties: [
        "EnvironmentId",
        "EnvironmentArn",
        "Status",
        "EndpointURL",
        "CNAME",
        "DateCreated",
        "DateUpdated",
        "Health",
        "HealthStatus",
        "ApplicationName",
        "PlatformArn",
      ],
      inferName:
        ({ dependenciesSpec: { application } }) =>
        ({ EnvironmentName }) =>
          pipe(
            tap((params) => {
              assert(application);
            }),
            () => `${application}::${EnvironmentName}`
          )(),
      propertiesDefault: { AbortableOperationInProgress: false },
      dependencies: {
        application: {
          type: "Application",
          group: GROUP,
          parent: true,
          dependencyId: ({ lives, config }) => get("ApplicationName"),
        },
        applicationVersion: {
          type: "ApplicationVersion",
          group: GROUP,
          dependencyId:
            ({ lives, config }) =>
            ({ ApplicationName, VersionLabel }) =>
              pipe(
                lives.getByType({
                  type: "ApplicationVersion",
                  group: GROUP,
                  providerName: config.providerName,
                }),
                find(
                  and(
                    eq(get("live.ApplicationName"), ApplicationName),
                    eq(get("live.VersionLabel"), VersionLabel)
                  )
                ),
                get("id")
              )(),
        },
      },
    },
  ],
  map(
    defaultsDeep({
      group: GROUP,
      compare: compare({}),
      tagsKey,
    })
  )
);
