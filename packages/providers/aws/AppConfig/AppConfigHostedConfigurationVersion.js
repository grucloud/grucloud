import assert from "node:assert";
import {
  all,
  append,
  assign,
  callProp,
  defaultsDeep,
  eq,
  evolve,
  get,
  identity,
  isEmpty,
  isIn,
  pick,
  pipe,
  switchCase,
  tap,
  unless,
  when,
} from "riocuru";
import { getByNameCore } from "@grucloud/core/Common.js";

import { getField } from "@grucloud/core/ProviderCommon.js";

import { Tagger } from "./AppConfigCommon.js";

const managedByOther =
  ({ lives, config }) =>
  (live) =>
    pipe(
      () => live,
      get("ConfigurationProfileId"),
      lives.getById({
        type: "ConfigurationProfile",
        group: "AppConfig",
        providerName: config.providerName,
      }),
      get("managedByOther")
    )();

const pickId = pipe(
  tap(({ VersionNumber, ApplicationId, ConfigurationProfileId }) => {
    assert(VersionNumber);
    assert(ApplicationId);
    assert(ConfigurationProfileId);
  }),
  pick(["VersionNumber", "ApplicationId", "ConfigurationProfileId"])
);

const buildArn = () =>
  pipe(
    get("Arn"),
    tap((arn) => {
      assert(arn);
    })
  );

const assignArn = ({ config }) =>
  pipe(
    tap((params) => {
      assert(config.region);
    }),
    assign({
      Arn: pipe(
        pickId,
        ({ VersionNumber, ApplicationId, ConfigurationProfileId }) =>
          `arn:${config.partition}:appconfig:${
            config.region
          }:${config.accountId()}:application/${ApplicationId}/configurationprofile/${ConfigurationProfileId}/hostedconfigurationversion/${VersionNumber}`
      ),
    })
  );

const parseJsonContent = pipe(
  when(
    eq(get("ContentType"), "application/json"),
    pipe(
      tap(({ Content }) => {
        assert(Content);
      }),
      evolve({
        Content: pipe(
          JSON.parse,
          (x) =>
            JSON.stringify(
              x,
              (key, value) =>
                pipe(
                  () => key,
                  switchCase(
                    isIn(["_updatedAt", "_createdAt"]),
                    undefined,
                    () => value
                  )
                )(),
              4
            ),
          JSON.parse
        ),
      })
    )
  )
);

const stringifyJsonContent = pipe(
  when(
    eq(get("ContentType"), "application/json"),
    evolve({ Content: JSON.stringify })
  )
);

const decorate = ({ config }) =>
  pipe(
    // The content may be empty
    tap(({ Content }) => {
      assert(config);
      assert.notEqual(Content, undefined, "no Content in the version");
    }),
    evolve({ Content: (Content) => Buffer.from(Content).toString() }),
    parseJsonContent,
    assignArn({ config })
  );

export const AppConfigHostedConfigurationVersion = () => ({
  type: "HostedConfigurationVersion",
  package: "appconfig",
  client: "AppConfig",
  ignoreErrorCodes: ["ResourceNotFoundException"],
  managedByOther,
  cannotBeDeleted: managedByOther,
  inferName:
    ({ dependenciesSpec }) =>
    () =>
      `${dependenciesSpec.configurationProfile}`,
  findName:
    ({ lives, config }) =>
    (live) =>
      pipe(
        () => live,
        get("ConfigurationProfileId"),
        lives.getById({
          type: "ConfigurationProfile",
          group: "AppConfig",
          providerName: config.providerName,
        }),
        get("name", live.ConfigurationProfileId),
        unless(() => live.Latest, append(`::${live.VersionNumber}`))
      )(),
  findId: () =>
    pipe(
      ({ ApplicationId, ConfigurationProfileId }) =>
        `${ApplicationId}::${ConfigurationProfileId}`
    ),
  omitProperties: [
    "Arn",
    "Id",
    "ConfigurationProfileId",
    "ApplicationId",
    "VersionNumber",
    "Latest",
  ],
  dependencies: {
    configurationProfile: {
      type: "ConfigurationProfile",
      group: "AppConfig",
      parent: true,
      dependencyId: ({ lives, config }) => get("ConfigurationProfileId"),
    },
  },
  getByName: getByNameCore,
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/AppConfig.html#getHostedConfigurationVersion-property
  getById: {
    method: "getHostedConfigurationVersion",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/AppConfig.html#createHostedConfigurationVersion-property
  create: {
    filterPayload: stringifyJsonContent,
    method: "createHostedConfigurationVersion",
    pickCreated: ({ payload }) => pipe(identity),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/AppConfig.html#deleteHostedConfigurationVersion-property
  destroy: {
    method: "deleteHostedConfigurationVersion",
    pickId,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/AppConfig.html#listHostedConfigurationVersions-property
  getList: ({ client, endpoint, getById, config }) =>
    pipe(
      {
        parent: { type: "ConfigurationProfile", group: "AppConfig" },
        pickKey: pipe(
          all({
            ConfigurationProfileId: get("Id"),
            ApplicationId: get("ApplicationId"),
          })
        ),
        method: "listHostedConfigurationVersions",
        getParam: "Items",
        config,
        transformListPost: () =>
          pipe(
            callProp("sort", (a, b) => b.VersionNumber - a.VersionNumber),
            unless(isEmpty, ([latest, ...others]) => [
              { ...latest, Latest: true },
              ...others,
            ]),
            callProp("reverse")
          ),
        decorate: () => pipe(getById({})),
      },
      client.getListWithParent
    ),
  update:
    ({ endpoint }) =>
    ({ pickId, payload, diff, live }) =>
      pipe(
        tap((params) => {
          assert(endpoint);
          assert(payload.ApplicationId);
          assert(payload.ConfigurationProfileId);
          assert(payload.ContentType);
        }),
        () => payload,
        endpoint().createHostedConfigurationVersion
      )(),
  tagger: pipe(
    ({ config }) => ({
      buildArn: buildArn({ config }),
    }),
    Tagger
  ),
  // TODO Tags
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    dependencies: { configurationProfile },
    config,
  }) =>
    pipe(
      tap((params) => {
        assert(configurationProfile);
      }),
      () => otherProps,
      defaultsDeep({
        ApplicationId: getField(configurationProfile, "ApplicationId"),
        ConfigurationProfileId: getField(configurationProfile, "Id"),
      })
    )(),
});
