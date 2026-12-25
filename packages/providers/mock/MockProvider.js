import assert from "node:assert";
import { setTimeout } from "node:timers/promises";
import {
  all,
  defaultsDeep,
  identity,
  map,
  omit,
  pipe,
  switchCase,
  tap,
} from "riocuru";
import CoreProvider from "@grucloud/core/CoreProvider.js";
import { toTagName } from "@grucloud/core/TagName.js";
import { getField, mergeConfig } from "@grucloud/core/ProviderCommon.js";
import { compare } from "@grucloud/core/Common.js";
import { MockClient } from "./MockClient.js";
import { MockCloud } from "./MockCloud.js";
import { isOurMinion } from "./MockTag.js";
import { createMockHttpClient } from "./MockHttpClient.js";

const resourceDefaults =
  (config) =>
  ({ name, properties }) => ({
    name,
    tags: [toTagName({ name, tag: config.tag })],
    ...properties,
  });

const serverDefaults =
  (config) =>
  ({
    name,
    dependencies: { ip },
    properties: {
      machineType,
      diskType = "pd-standard",
      diskSizeGb = 10,
      ...otherProperties
    },
  }) =>
    pipe(
      otherProperties,
      defaultsDeep({
        name,
        zone: `projects/${config.project}/zones/${config.zone}`,
        machineType: `projects/${config.project}/zones/${config.zone}/machineTypes/${machineType}`,
        tags: {
          items: [toTagName({ name, tag: config.tag })],
        },
        disks: [
          {
            deviceName: toTagName({ name, tag: config.tag }),
            initializeParams: {
              sourceImage:
                "projects/debian-cloud/global/images/debian-9-stretch-v20200420",
              diskType: `projects/${config.project}/zones/${config.zone}/diskTypes/${diskType}`,
              diskSizeGb,
            },
          },
        ],
        networkInterfaces: [
          {
            subnetwork: `projects/${config.project}/regions/${config.region}/subnetworks/default`,
            accessConfigs: [
              pipe(
                ip,
                switchCase(
                  identity,
                  (ip) => ({ natIP: getField(ip, "address") }),
                  () => ({})
                )
              ),
            ],
          },
        ],
      })
    );

const fnSpecs = pipe(
  tap(({ createHttpClient }) => {
    assert(createHttpClient);
  }),
  all({ config: identity, configDefault: resourceDefaults }),
  ({ config, configDefault }) =>
    pipe(
      [
        {
          Client: pipe(
            ({ spec }) => ({
              spec,
              url: `/image`,
              config,
            }),
            MockClient
          ),

          type: "Image",
          listOnly: true,
        },
        {
          Client: pipe(
            ({ spec }) => ({
              spec,
              url: `/volume`,
              config,
              configDefault,
            }),
            MockClient
          ),
          type: "Volume",
        },
        {
          Client: pipe(
            ({ spec }) => ({
              spec,
              url: `/ip`,
              config,
              configDefault,
            }),
            MockClient
          ),
          type: "Ip",
        },
        {
          Client: pipe(
            ({ spec }) => ({
              spec,
              url: `/security_group`,
              config,
              configDefault,
            }),
            MockClient
          ),
          type: "SecurityGroup",
          dependencies: {
            securityGroup: { type: "SecurityGroup", group: "Compute" },
          },
        },
        {
          dependencies: {
            securityGroups: {
              type: "SecurityGroup",
              group: "Compute",
              list: true,
            },
            ip: {
              type: "Ip",
              group: "Compute",
            },
            volume: {
              type: "Volume",
              group: "Compute",
            },
          },
          Client: pipe(
            ({ spec }) => ({
              spec,
              url: `/server`,
              config,
              configDefault: serverDefaults(config),
            }),
            MockClient
          ),
          type: "Server",
        },
      ],
      map(
        defaultsDeep({
          isOurMinion,
          compare: compare({ filterLive: pipe(() => ["id"], omit) }),
          group: "Compute",
        })
      )
    )
);

const providerType = "mock";

const makeConfig = (options) => () => mergeConfig(options);

export const MockProvider = pipe(
  ({ name = providerType, config, configs = [], ...other }) => ({
    name,
    other,
    makeConfig: makeConfig({
      configDefault: {
        retryCount: 2,
        retryDelay: 100,
        mockCloud: MockCloud(),
        createHttpClient: createMockHttpClient,
      },
      config,
      configs,
    }),
  }),
  ({ name, other, makeConfig }) => ({
    type: providerType,
    name,
    makeConfig,
    fnSpecs,
    start: pipe(() => 1, setTimeout),
    info: makeConfig,
    ...other,
  }),
  CoreProvider
);
