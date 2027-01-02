import assert from "node:assert";
import { defaultsDeep, get, pick, pipe, tap, omit } from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";
import { buildTags } from "../AwsCommon.js";
import { compareTags, createCatalogTagger } from "./ServiceCatalogCommon.js";

const pickId = pipe(
  tap(({ Id }) => {
    assert(Id);
  }),
  pick(["Id"])
);

const decorate = ({ endpoint, config }) =>
  pipe(
    tap((params) => {
      assert(endpoint);
    }),
    ({ Tags, TagsOptions, PortfolioDetail, Budgets }) => ({
      ...PortfolioDetail,
      Tags,
      TagsOptions,
      // Budgets, TODO
    })
  );

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ServiceCatalog.html
export const ServiceCatalogPortfolio = ({ cost }) => ({
  type: "Portfolio",
  cost: cost.free,
  package: "service-catalog",
  client: "ServiceCatalog",
  propertiesDefault: {},
  compare: compareTags,
  omitProperties: ["Id", "ARN", "CreatedTime"],
  inferName: () =>
    pipe(
      get("DisplayName"),
      tap((Name) => {
        assert(Name);
      })
    ),
  findName: () =>
    pipe(
      get("DisplayName"),
      tap((name) => {
        assert(name);
      })
    ),
  findId: () =>
    pipe(
      get("Id"),
      tap((id) => {
        assert(id);
      })
    ),
  ignoreErrorCodes: ["ResourceNotFoundException"],
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ServiceCatalog.html#describePortfolio-property
  getById: {
    method: "describePortfolio",
    //getField: "PortfolioDetail",
    pickId,
    decorate,
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ServiceCatalog.html#listPortfolios-property
  getList: {
    method: "listPortfolios",
    getParam: "PortfolioDetails",
    decorate: get("getById"),
  },

  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ServiceCatalog.html#createPortfolio-property
  create: {
    method: "createPortfolio",
    pickCreated: ({ payload }) => pipe(get("PortfolioDetail")),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ServiceCatalog.html#updatePortfolio-property
  update: {
    method: "updatePortfolio",
    filterParams: ({ payload, diff, live }) =>
      pipe(() => payload, omit(["Tags"]), defaultsDeep(pickId(live)))(),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ServiceCatalog.html#deletePortfolio-property
  destroy: {
    method: "deletePortfolio",
    pickId,
  },
  getByName: getByNameCore,
  tagger: createCatalogTagger("updatePortfolio"),
  configDefault: ({
    name,
    namespace,
    properties: { Tags, ...otherProps },
    dependencies: {},
    config,
  }) =>
    pipe(
      () => otherProps,
      defaultsDeep({
        Tags: buildTags({ name, config, namespace, UserTags: Tags }),
      })
    )(),
});
