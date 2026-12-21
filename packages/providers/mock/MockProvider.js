import assert from "node:assert";
import { setTimeout } from "node:timers/promises";
import { defaultsDeep, identity, map, omit, pipe, switchCase } from "riocuru";
import CoreProvider from "@grucloud/core/CoreProvider.js";
import { toTagName } from "@grucloud/core/TagName.js";
import { getField, mergeConfig } from "@grucloud/core/ProviderCommon.js";
import { compare } from "@grucloud/core/Common.js";
import { MockClient } from "./MockClient.js";
import { MockCloud } from "./MockCloud.js";
import { isOurMinion } from "./MockTag.js";
import { createAxiosMock } from "./MockAxios.js";

const fnSpecs = (config) => {
  const { createAxios } = config;
  assert(createAxios);

  const configDefault = ({ name, properties }) => ({
    name,
    tags: [toTagName({ name, tag: config.tag })],
    ...properties,
  });

  return pipe(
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
            configDefault: async ({
              name,
              properties,
              dependencies: { ip },
            }) => {
              const {
                machineType,
                diskType = "pd-standard",
                diskSizeGb = 10,
                ...otherProperties
              } = properties;
              return pipe(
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
            },
          }),
          MockClient
        ),
        type: "Server",
      },
    ],
    map(
      defaultsDeep({
        isOurMinion,
        compare: compare({ filterLive: () => pipe(() => ["id"], omit)() }),
        group: "Compute",
      })
    )
  );
};
const providerType = "mock";

export const MockProvider = ({
  name = providerType,
  config,
  configs = [],
  ...other
}) => {
  const configDefault = {
    retryCount: 2,
    retryDelay: 100,
    mockCloud: MockCloud(),
    createAxios: createAxiosMock,
  };

  const mergeConfigMock = () => mergeConfig({ configDefault, config, configs });

  return CoreProvider({
    type: providerType,
    name,
    makeConfig: mergeConfigMock,
    fnSpecs,
    start: pipe(() => 1, setTimeout),
    info: mergeConfigMock,
    ...other,
  });
};
