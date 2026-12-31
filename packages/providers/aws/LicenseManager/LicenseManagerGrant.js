import assert from "node:assert";
import {
  assign,
  defaultsDeep,
  get,
  identity,
  map,
  pick,
  pipe,
  tap,
} from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";
import { replaceAccountAndRegion, buildTags } from "../AwsCommon.js";
import {
  ignoreErrorCodes,
  Tagger,
  assignTags,
} from "./LicenseManagerCommon.js";

const buildArn = () => get("GrantArn");

const pickId = pipe(
  tap(({ GrantArn }) => {
    assert(GrantArn);
  }),
  pick(["GrantArn", "Version"])
);

const decorate = ({ endpoint, config }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
    }),
    ({ GranteePrincipalArn, ...other }) => ({
      ...other,
      Principals: [GranteePrincipalArn],
    }),
    assignTags({ buildArn: buildArn(), endpoint })
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/LicenseManager.html
export const LicenseManagerGrant = () => ({
  type: "Grant",
  package: "license-manager",
  client: "LicenseManager",
  propertiesDefault: {},
  omitProperties: ["LicenseArn", "GrantStatus", "GrantedOperations"],
  inferName: () =>
    pipe(
      get("GrantName"),
      tap((Name) => {
        assert(Name);
      })
    ),
  findName: () =>
    pipe(
      get("GrantName"),
      tap((name) => {
        assert(name);
      })
    ),
  findId: () =>
    pipe(
      get("GrantArn"),
      tap((id) => {
        assert(id);
      })
    ),
  ignoreErrorCodes,
  dependencies: {
    license: {
      type: "License",
      group: "LicenseManager",
      parent: true,
      dependencyId: ({ lives, config }) =>
        pipe(
          get("LicenseArn"),
          tap((LicenseArn) => {
            assert(LicenseArn);
          })
        ),
    },
  },
  filterLive: ({ lives, providerConfig }) =>
    pipe(
      assign({
        HomeRegion: replaceAccountAndRegion({ lives, providerConfig }),
        Principals: pipe(
          get("Principals"),
          map(replaceAccountAndRegion({ lives, providerConfig }))
        ),
      })
    ),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/LicenseManager.html#getGrant-property
  getById: {
    method: "getGrant",
    getField: "Grant",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/LicenseManager.html#listGrants-property
  getList: {
    method: "listDistributedGrants",
    getParam: "Grants",
    decorate: get("getById"),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/LicenseManager.html#createGrant-property
  create: {
    method: "createGrant",
    pickCreated: ({ payload }) => pipe(identity),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/LicenseManager.html#updateGrant-property
  // TODO update
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/LicenseManager.html#deleteGrant-property
  destroy: {
    method: "deleteGrant",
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
    dependencies: { license },
    config,
  }) =>
    pipe(
      tap(() => {
        assert(license);
      }),
      () => otherProps,
      defaultsDeep({
        Tags: buildTags({ name, config, namespace, UserTags: Tags }),
      }),
      defaultsDeep({ LicenseArn: getField(license, "LicenseArn") })
    )(),
});
