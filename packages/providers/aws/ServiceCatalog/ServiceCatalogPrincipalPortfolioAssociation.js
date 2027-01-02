import assert from "node:assert";
import {
  all,
  defaultsDeep,
  eq,
  find,
  get,
  isEmpty,
  pick,
  pipe,
  switchCase,
  tap,
  unless,
} from "riocuru";

import { getByNameCore } from "@grucloud/core/Common.js";
import { getField } from "@grucloud/core/ProviderCommon.js";

const pickId = pipe(
  tap(({ PortfolioId, PrincipalARN }) => {
    assert(PortfolioId);
    assert(PrincipalARN);
  }),
  pick(["PortfolioId", "PrincipalARN"])
);

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ServiceCatalog.html
export const ServiceCatalogPrincipalPortfolioAssociation = ({ cost }) => ({
  type: "PrincipalPortfolioAssociation",
  cost: cost.free,
  package: "service-catalog",
  client: "ServiceCatalog",
  propertiesDefault: {},
  omitProperties: ["PortfolioId", "PrincipalARN"],
  inferName: ({
    dependenciesSpec: {
      iamRole, //TODO other principal
      portfolio,
    },
  }) =>
    pipe(
      tap((params) => {
        assert(portfolio);
      }),
      // TODO
      () => `${portfolio}::${iamRole}`
    ),
  findName:
    ({ lives, config }) =>
    (live) =>
      pipe(
        () => live,
        tap((id) => {
          assert(id);
        }),
        all({
          iamRole: pipe(
            get("PrincipalARN"),
            tap((id) => {
              assert(id);
            }),
            lives.getById({
              type: "Role",
              group: "IAM",
              providerName: config.providerName,
            }),
            get("name", live.PrincipalARN)
          ),
          portfolio: pipe(
            get("PortfolioId"),
            tap((id) => {
              assert(id);
            }),
            lives.getById({
              type: "Portfolio",
              group: "ServiceCatalog",
              providerName: config.providerName,
            }),
            get("name", live.PortfolioId)
          ),
        }),
        tap(({ portfolio }) => {
          assert(portfolio);
        }),
        // TODO other
        ({ portfolio, iamRole }) => `${portfolio}::${iamRole}`
      )(),
  findId: () =>
    pipe(
      tap(({ PortfolioId, PrincipalARN }) => {
        assert(PortfolioId);
        assert(PrincipalARN);
      }),
      ({ PortfolioId, PrincipalARN }) => `${PortfolioId}::${PrincipalARN}`
    ),
  ignoreErrorCodes: ["ResourceNotFoundException", "InvalidParametersException"],
  dependencies: {
    iamRole: {
      type: "Role",
      group: "IAM",
      dependencyId: ({ lives, config }) => pipe(get("PrincipalARN")),
    },
    portfolio: {
      type: "Portfolio",
      group: "ServiceCatalog",
      parent: true,
      dependencyId: ({ lives, config }) => pipe(get("PortfolioId")),
    },
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ServiceCatalog.html#getPrincipalPortfolioAssociation-property
  getById: {
    method: "listPrincipalsForPortfolio",
    pickId,
    decorate: ({ live }) =>
      pipe(
        tap((params) => {
          assert(live.PortfolioId);
        }),
        get("Principals"),
        find(eq(get("PrincipalARNs"), live.PrincipalARNs)),
        unless(isEmpty, pipe(defaultsDeep({ PortfolioId: live.PortfolioId })))
      ),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ServiceCatalog.html#listPortfoliosForProduct-property
  getList: ({ client, endpoint, getById, config }) =>
    pipe(
      {
        parent: { type: "Portfolio", group: "ServiceCatalog" },
        pickKey: pipe(
          tap(({ Id }) => {
            assert(Id);
          }),
          ({ Id }) => ({ PortfolioId: Id })
        ),
        method: "listPrincipalsForPortfolio",
        getParam: "Principals",
        config,
        decorate: ({ parent }) =>
          pipe(
            tap((params) => {
              assert(parent.Id);
            }),
            defaultsDeep({ PortfolioId: parent.Id })
          ),
      },
      client.getListWithParent
    ),
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ServiceCatalog.html#associatePrincipalWithPortfolio-property
  create: {
    method: "associatePrincipalWithPortfolio",
    pickCreated: ({ payload }) => pipe(() => payload),
  },
  // https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/ServiceCatalog.html#disassociatePrincipalFromPortfolio-property
  destroy: {
    method: "disassociatePrincipalFromPortfolio",
    pickId,
  },
  getByName: getByNameCore,
  configDefault: ({
    properties: { ...otherProps },
    dependencies: { iamRole, portfolio },
    config,
  }) =>
    pipe(
      tap((params) => {
        assert(portfolio);
      }),
      () => otherProps,
      defaultsDeep({
        PortfolioId: getField(portfolio, "Id"),
      }),
      switchCase(
        () => iamRole,
        defaultsDeep({ PrincipalARN: getField(iamRole, "Arn") }),
        () => {
          assert(false, "missing principal");
        }
      )
    )(),
});
