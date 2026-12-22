import assert from "node:assert";
import { append, assign, callProp, get, pipe, tap } from "riocuru";

const isDefaultSavedSearch = () =>
  pipe(
    tap((params) => {
      assert(params.name);
    }),
    get("name"),
    callProp("startsWith", "LogManagement(")
  );

export const fnSpecs = ({ config }) =>
  pipe(() => [
    {
      // https://docs.microsoft.com/en-us/rest/api/loganalytics/workspaces
      group: "OperationalInsights",
      type: "SavedSearch",
      ignoreResource: () => () => true,
      managedByOther: isDefaultSavedSearch,
      cannotBeDeleted: isDefaultSavedSearch,
    },
    {
      // https://docs.microsoft.com/en-us/rest/api/loganalytics/workspaces
      group: "OperationalInsights",
      type: "Workspace",
      propertiesDefault: {
        properties: {
          publicNetworkAccessForIngestion: "Enabled",
          publicNetworkAccessForQuery: "Enabled",
          workspaceCapping: { dailyQuotaGb: -1 },
          features: { enableLogAccessUsingOnlyResourcePermissions: true },
        },
      },
      //TODO the generated environmentVariables should be empty
      environmentVariables: [],
      decorate: ({ httpClient }) =>
        pipe(
          () => ({
            sharedKeys: pipe(
              get("id"),
              append("/sharedKeys?api-version=2020-08-01"),
              httpClient.post,
              get("data")
            ),
          }),
          assign
        )(),
    },
  ])();
