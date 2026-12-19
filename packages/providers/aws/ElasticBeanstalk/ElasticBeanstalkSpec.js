import assert from "node:assert";
import rubico from "rubico";
const { tap, pipe, map, get, omit } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { compareAws } from "../AwsCommon.js";
import { ElasticBeanstalkApplication } from "./ElasticBeanstalkApplication.js";
import { ElasticBeanstalkApplicationVersion } from "./ElasticBeanstalkApplicationVersion.js";
import { ElasticBeanstalkEnvironment } from "./ElasticBeanstalkEnvironment.js";

const GROUP = "ElasticBeanstalk";
const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });

export default pipe([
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
          pipe([() => `${application}::${VersionLabel}`])(),
      propertiesDefault: {},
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
          pipe([
            tap((params) => {
              assert(application);
            }),
            () => `${application}::${EnvironmentName}`,
          ])(),
      propertiesDefault: { AbortableOperationInProgress: false },
      dependencies: {
        application: {
          type: "Application",
          group: GROUP,
          parent: true,
          dependencyId: ({ lives, config }) => get("ApplicationName"),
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
  ),
]);
