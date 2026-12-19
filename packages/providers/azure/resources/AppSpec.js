import assert from "node:assert";
import rubico from "rubico";
const { pipe, eq, get, tap, map } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep, find } = rubicoX;
import { compare } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";
import { findDependenciesResourceGroup, buildTags } from "../AzureCommon.js";

export const fnSpecs = ({ config }) =>
  pipe([
    () => [
      {
        // https://docs.microsoft.com/en-us/rest/api/app/
        type: "ManagedEnvironment",
        isInstanceDown: pipe([
          tap((params) => {
            assert(true);
          }),
          eq(get("properties.provisioningState"), "ScheduledForDelete"),
        ]),
        findDependencies: ({ live, lives }) => [
          findDependenciesResourceGroup({ live, lives, config }),
          {
            type: "Workspace",
            group: "OperationalInsights",
            ids: [
              pipe([
                () => live,
                get(
                  "properties.appLogsConfiguration.logAnalyticsConfiguration.customerId"
                ),
                (customerId) =>
                  pipe([
                    tap((params) => {
                      assert(customerId);
                    }),
                    lives.getByType({
                      providerName: config.providerName,
                      type: "Workspace",
                      group: "OperationalInsights",
                    }),
                    find(eq(get("live.properties.customerId"), customerId)),
                    get("id"),
                  ])(),
              ])(),
            ],
          },
        ],
        configDefault: ({ properties, dependencies: { workspace } }) =>
          pipe([
            tap(() => {
              assert(workspace);
            }),
            () => properties,
            defaultsDeep({
              tags: buildTags(config),
              properties: {
                environmentType: "Managed",
                appLogsConfiguration: {
                  logAnalyticsConfiguration: {
                    customerId: getField(workspace, "properties.customerId"),
                    sharedKey: getField(
                      workspace,
                      "sharedKeys.primarySharedKey"
                    ),
                  },
                },
              },
            }),
            tap((params) => {
              assert(true);
            }),
          ])(),
      },
    ],
    map(defaultsDeep({ group: "App" })),
  ])();
