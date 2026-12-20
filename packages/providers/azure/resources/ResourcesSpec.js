import assert from "node:assert";
import {
  callProp,
  eq,
  filterOut,
  get,
  map,
  pick,
  pipe,
  some,
  tap,
} from "riocuru";

export const fnSpecs = ({ config }) => {
  const isDefaultResourceGroup = () =>
    pipe(get("name"), callProp("startsWith", "DefaultResourceGroup"));

  return pipe(() => [
    {
      // https://docs.microsoft.com/en-us/rest/api/resources/resource-groups
      group: "Resources",
      type: "ResourceGroup",
      dependencies: {},
      //TODO remove
      pickPropertiesCreate: ["tags"],
      ignoreResource: () =>
        pipe(
          tap((params) => {
            assert(params.name);
          }),
          get("name"),
          callProp("startsWith", "DefaultResourceGroup")
        ),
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
        pipe(get("value", []), filterOut(eq(get("name"), "NetworkWatcherRG"))),
    },
  ])();
};
