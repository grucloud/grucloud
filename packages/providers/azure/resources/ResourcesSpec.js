import assert from "node:assert";
import rubico from "rubico";
const { pipe, eq, get, tap, pick, map, filter, not, any } = rubico;
import rubicoX from "rubico/x/index.js";
const { callProp } = rubicoX;

export const fnSpecs = ({ config }) => {
  const isDefaultResourceGroup = () =>
    pipe([get("name"), callProp("startsWith", "DefaultResourceGroup")]);

  return pipe([
    () => [
      {
        // https://docs.microsoft.com/en-us/rest/api/resources/resource-groups
        group: "Resources",
        type: "ResourceGroup",
        dependencies: {},
        //TODO remove
        pickPropertiesCreate: ["tags"],
        ignoreResource: () =>
          pipe([
            tap((params) => {
              assert(params.name);
            }),
            get("name"),
            callProp("startsWith", "DefaultResourceGroup"),
          ]),
        methods: {
          get: {
            path: "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}",
          },
          delete: {
            path: "/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}",
          },
          getAll: {
            path: `/subscriptions/{subscriptionId}/resourcegroups`,
          },
        },
        apiVersion: "2021-04-01",
        cannotBeDeleted: isDefaultResourceGroup,
        isDefault: isDefaultResourceGroup,
        managedByOther: isDefaultResourceGroup,
        onResponseList: () =>
          pipe([
            get("value", []),
            filter(not(eq(get("name"), "NetworkWatcherRG"))),
          ]),
      },
    ],
  ])();
};
