import assert from "node:assert";
import {
  assign,
  flatMap,
  get,
  identity,
  map,
  omit,
  pick,
  pipe,
  tap,
} from "riocuru";
import { replaceWithName } from "@grucloud/core/Common.js";

import { getByNameCore } from "@grucloud/core/Common.js";

import { assignTags } from "./CostExplorerCommon.js";

const buildArn = () =>
  pipe(
    get("CostCategoryArn"),
    tap((arn) => {
      assert(arn);
    })
  );

const pickId = pipe(
  tap(({ CostCategoryArn }) => {
    assert(CostCategoryArn);
  }),
  pick(["CostCategoryArn"])
);

const decorate = ({ endpoint }) => pipe(assignTags({ buildArn, endpoint }));

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CostExplorer.html
export const CostExplorerCostCategory = () => ({
  type: "CostCategory",
  package: "cost-explorer",
  client: "CostExplorer",
  propertiesDefault: {},
  omitProperties: [
    "CostCategoryArn",
    "ProcessingStatus",
    "NumberOfRules",
    "ProcessingStatus",
  ],
  inferName: () =>
    pipe(
      get("Name"),
      tap((Name) => {
        assert(Name);
      })
    ),
  findName: () =>
    pipe(
      get("Name"),
      tap((name) => {
        assert(name);
      })
    ),
  findId: () =>
    pipe(
      get("CostCategoryArn"),
      tap((id) => {
        assert(id);
      })
    ),
  ignoreErrorCodes: ["ResourceNotFoundException"],
  dependencies: {
    accounts: {
      type: "Account",
      group: "Organisations",
      list: true,
      dependencyIds: ({ lives, config }) =>
        pipe(get("Rules"), flatMap(get("Rule.Dimensions.Values"))),
    },
  },
  filterLive: ({ lives, providerConfig }) =>
    pipe(
      assign({
        Rules: pipe(
          get("Rules"),
          map(
            assign({
              Rule: pipe(
                get("Rule"),
                assign({
                  Dimensions: pipe(
                    get("Dimensions"),
                    assign({
                      Values: pipe(
                        get("Values"),
                        map(
                          replaceWithName({
                            groupType: "Organisations::Account",
                            path: "id",
                            providerConfig,
                            lives,
                          })
                        )
                      ),
                    })
                  ),
                })
              ),
            })
          )
        ),
      })
    ),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CostExplorer.html#getCostCategory-property
  getById: {
    method: "describeCostCategoryDefinition",
    getField: "CostCategory",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CostExplorer.html#listCostCategorys-property
  getList: {
    method: "listCostCategoryDefinitions",
    getParam: "CostCategoryReferences",
    decorate: get("getById"),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CostExplorer.html#createCostCategory-property
  create: {
    method: "createCostCategoryDefinition",
    pickCreated: ({ payload }) => pipe(identity),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CostExplorer.html#updateCostCategoryDefinition-property
  update: {
    method: "updateCostCategoryDefinition",
    filterParams: pipe(
      ({ payload, live }) => ({ ...payload, ...pickId(live) }),
      omit(["Name", "ResourceTags", "Tags"])
    ),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CostExplorer.html#deleteCostCategory-property
  destroy: {
    method: "deleteCostCategoryDefinition",
    pickId,
  },
  getByName: getByNameCore,
  configDefault: ({
    name,
    namespace,
    properties: { ...otherProps },
    dependencies: {},
    config,
  }) => pipe(() => otherProps)(),
});
