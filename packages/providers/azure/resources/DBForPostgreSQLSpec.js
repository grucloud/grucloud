import assert from "node:assert";
import {
  callProp,
  defaultsDeep,
  eq,
  get,
  identity,
  last,
  map,
  or,
  pipe,
  tap,
} from "riocuru";

const group = "DBforPostgreSQL";

export const fnSpecs = ({ config }) =>
  pipe(
    () => [
      {
        type: "Configuration",
        ignoreResource: () =>
          pipe(eq(get("live.properties.source"), "system-default")),
      },
      {
        type: "Database",
        ignoreResource: () =>
          pipe(
            get("name"),
            callProp("split", "::"),
            last,
            or(callProp("startsWith", "azure_"), eq(identity, "postgres"))
          ),
        cannotBeDeleted: () => pipe(() => true),
      },
      {
        type: "FlexibleServer",
        dependencies: {
          resourceGroup: {
            type: "ResourceGroup",
            group: "Resources",
            name: "resourceGroupName",
            parent: true,
          },
          subnet: {
            type: "Subnet",
            group: "Network",
            createOnly: true,
          },
          //private dns zone
        },
        propertiesDefault: {
          properties: {
            availabilityZone: "2",
            backup: {
              backupRetentionDays: 7,
              geoRedundantBackup: "Disabled",
            },
            highAvailability: { mode: "Disabled" },
          },
        },
      },
      //{ type: "PrivateEndpointConnection", apiVersion: "2021-06-01" },
      // { type: "VirtualNetworkRule", apiVersion: "2021-06-01" },
      // { type: "ServerSecurityAlertPolicy", apiVersion: "2021-06-01" },
      // { type: "ServerKey", apiVersion: "2020-02-14-preview" },
      // { type: "ServerAdministrator", apiVersion: "2021-06-01" },
    ],
    map(defaultsDeep({ group }))
  )();
