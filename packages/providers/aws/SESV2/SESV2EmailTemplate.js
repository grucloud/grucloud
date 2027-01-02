import assert from "node:assert";
import { get, pick, pipe, tap, defaultsDeep } from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";
import { buildTags } from "../AwsCommon.js";
import { Tagger } from "./SESV2Common.js";

const buildArn =
  ({ config }) =>
  ({ TemplateName }) =>
    `arn:${config.partition}:ses:${
      config.region
    }:${config.accountId()}:template/${TemplateName}`;

const pickId = pipe(
  tap(({ TemplateName }) => {
    assert(TemplateName);
  }),
  pick(["TemplateName"])
);

const decorate = ({ endpoint, config }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
    })
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SESV2.html
export const SESV2EmailTemplate = ({ cost }) => ({
  type: "EmailTemplate",
  cost: cost.free,
  package: "sesv2",
  client: "SESv2",
  propertiesDefault: {},
  omitProperties: [],
  inferName: () =>
    pipe(
      get("TemplateName"),
      tap((Name) => {
        assert(Name);
      })
    ),
  findName: () =>
    pipe(
      get("TemplateName"),
      tap((name) => {
        assert(name);
      })
    ),
  findId: () =>
    pipe(
      get("TemplateName"),
      tap((id) => {
        assert(id);
      })
    ),
  ignoreErrorCodes: ["NotFoundException"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SESV2.html#getEmailTemplate-property
  getById: {
    method: "getEmailTemplate",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SESV2.html#listEmailTemplates-property
  getList: {
    method: "listEmailTemplates",
    getParam: "TemplatesMetadata",
    decorate: get("getById"),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SESV2.html#createEmailTemplate-property
  create: {
    method: "createEmailTemplate",
    pickCreated: ({ payload }) => pipe(() => payload),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SESV2.html#updateEmailTemplate-property
  update: {
    method: "updateEmailTemplate",
    filterParams: ({ payload, diff, live }) => pipe(() => payload)(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SESV2.html#deleteEmailTemplate-property
  destroy: {
    method: "deleteEmailTemplate",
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
        Tags: buildTags({ name, config, namespace, UserTags: Tags }),
      })
    )(),
});
