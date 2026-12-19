import assert from "node:assert";
import rubico from "rubico";
const { pipe, tap, get, pick, eq } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, identity } = rubicoX;

import { getField } from "@grucloud/core/ProviderCommon.js";

import { getByNameCore } from "@grucloud/core/Common.js";

import { createAwsResource } from "../AwsClient.js";
import {
  tagResource,
  untagResource,
  assignTags,
} from "./ElasticBeanstalkCommon.js";
import { buildTags } from "../AwsCommon.js";

const pickId = pipe([
  pick(["ApplicationName", "VersionLabel"]),
  tap(({ ApplicationName, VersionLabel }) => {
    assert(ApplicationName);
    assert(VersionLabel);
  }),
]);

const buildArn = () => pipe([get("ApplicationVersionArn")]);

const decorate = ({ endpoint }) =>
  pipe([assignTags({ endpoint, buildArn: buildArn() })]);

const model = ({ config }) => ({
  package: "elastic-beanstalk",
  client: "ElasticBeanstalk",
  ignoreErrorCodes: ["InvalidParameterValue"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ElasticBeanstalk.html#describeApplicationVersions-property
  getById: {
    method: "describeApplicationVersions",
    getField: "ApplicationVersions",
    pickId: pipe([
      tap(({ VersionLabel, ApplicationName }) => {
        assert(VersionLabel);
        assert(ApplicationName);
      }),
      ({ VersionLabel, ApplicationName }) => ({
        VersionLabels: [VersionLabel],
        ApplicationName,
      }),
    ]),
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EMRServerless.html#createApplicationVersion-property
  create: {
    method: "createApplicationVersion",
    pickCreated: ({ payload }) => pipe([() => payload]),
    isInstanceUp: pipe([eq(get("Status"), "Ready")]),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EMRServerless.html#updateApplicationVersion-property
  update: {
    method: "updateApplicationVersion",
    filterParams: ({ payload, live }) => pipe([() => payload])(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EMRServerless.html#deleteApplicationVersion-property
  destroy: {
    method: "deleteApplicationVersion",
    pickId,
  },
});

export const ElasticBeanstalkApplicationVersion = ({ spec, config }) =>
  createAwsResource({
    model: model({ config }),
    spec,
    config,
    findName: () =>
      pipe([
        ({ ApplicationName, VersionLabel }) =>
          `${ApplicationName}::${VersionLabel}`,
      ]),
    findId: () => pipe([get("ApplicationVersionArn")]),
    // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/EMRServerless.html#describeApplicationVersions-property
    getList: ({ client, endpoint, getById, config }) =>
      pipe([
        () =>
          client.getListWithParent({
            parent: { type: "Application", group: "ElasticBeanstalk" },
            pickKey: pipe([pick(["ApplicationName"])]),
            method: "describeApplicationVersions",
            getParam: "ApplicationVersions",
            config,
            decorate,
          }),
      ])(),
    getByName: getByNameCore,
    tagResource: tagResource({
      buildArn: buildArn(config),
    }),
    untagResource: untagResource({
      buildArn: buildArn(config),
    }),
    configDefault: ({
      name,
      namespace,
      properties: { Tags, ...otherProps },
      dependencies: { application },
      config,
    }) =>
      pipe([
        tap((params) => {
          assert(application);
        }),
        () => otherProps,
        defaultsDeep({
          Tags: buildTags({
            name,
            config,
            namespace,
            UserTags: Tags,
          }),
        }),
      ])(),
  });
