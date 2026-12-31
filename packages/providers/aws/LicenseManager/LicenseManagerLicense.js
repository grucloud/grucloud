import assert from "node:assert";
import { get, identity, pick, pipe, tap, defaultsDeep } from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";
import { buildTags } from "../AwsCommon.js";
import { Tagger, assignTags } from "./LicenseManagerCommon.js";

const buildArn = () => get("LicenseArn");

const pickId = pipe(
  tap(({ LicenseArn }) => {
    assert(LicenseArn);
  }),
  pick(["LicenseArn", "SourceVersion"])
);

const decorate = ({ endpoint, config }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
    }),
    assignTags({ buildArn: buildArn(), endpoint })
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/LicenseManager.html
export const LicenseManagerLicense = () => ({
  type: "License",
  package: "license-manager",
  client: "LicenseManager",
  propertiesDefault: {},
  omitProperties: ["Issuer"],
  inferName: () =>
    pipe(
      get("LicenseName"),
      tap((Name) => {
        assert(Name);
      })
    ),
  findName: () =>
    pipe(
      get("LicenseName"),
      tap((name) => {
        assert(name);
      })
    ),
  findId: () =>
    pipe(
      get("LicenseArn"),
      tap((id) => {
        assert(id);
      })
    ),
  ignoreErrorCodes: ["ResourceNotFoundException"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/LicenseManager.html#getLicense-property
  getById: {
    method: "getLicense",
    getField: "License",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/LicenseManager.html#listLicenses-property
  getList: {
    method: "listLicenses",
    getParam: "Licenses",
    decorate: ({ getById }) =>
      pipe(
        tap((id) => {
          assert(id);
        }),
        getById,
        tap((id) => {
          assert(id);
        })
      ),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/LicenseManager.html#createLicense-property
  create: {
    method: "createLicense",
    pickCreated: ({ payload }) => pipe(identity),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/LicenseManager.html#updateLicense-property
  // TODO update
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/LicenseManager.html#deleteLicense-property
  destroy: {
    method: "deleteLicense",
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
