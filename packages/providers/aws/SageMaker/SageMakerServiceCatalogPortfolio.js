import assert from "node:assert";
import { eq, get, pipe, switchCase, tap } from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";

const pickId = pipe(() => ({}));

const decorate = ({ endpoint, config }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
    })
  );

const findName = () => pipe(() => "default");

const isDisabled = eq(get("Status"), "Disabled");

const cannotBeDeleted = () => pipe(isDisabled);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SageMaker.html
export const SageMakerServiceCatalogPortfolio = ({ cost }) => ({
  type: "ServiceCatalogPortfolio",
  cost: cost.free,
  package: "sagemaker",
  client: "SageMaker",
  propertiesDefault: {},
  // The update enables and disables the portfolio
  keepProperties: ["Status"],
  inferName: findName,
  findName,
  findId: findName,
  cannotBeDeleted,
  managedByOther: cannotBeDeleted,
  ignoreErrorCodes: ["ResourceNotFoundException"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SageMaker.html#getServicecatalogPortfolio-property
  getById: {
    method: "getSagemakerServicecatalogPortfolioStatus",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SageMaker.html#getSagemakerServicecatalogPortfolioStatus-property
  getList: {
    method: "getSagemakerServicecatalogPortfolioStatus",
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SageMaker.html#createServicecatalogPortfolio-property
  create: {
    method: "enableSagemakerServicecatalogPortfolio",
    pickCreated: ({ payload }) => pipe(() => payload),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SageMaker.html#updateServicecatalogPortfolio-property
  update:
    ({ endpoint, getById }) =>
    ({ payload, live, diff }) =>
      pipe(
        () => payload,
        switchCase(
          isDisabled,
          endpoint().enableSagemakerServicecatalogPortfolio,
          endpoint().disableSagemakerServicecatalogPortfolio
        )
      )(),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/SageMaker.html#disableSagemakerServicecatalogPortfolio-property
  destroy: {
    method: "disableSagemakerServicecatalogPortfolio",
    pickId,
    isInstanceDown: () => true,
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
