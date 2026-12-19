import assert from "node:assert";
import rubico from "rubico";
const { map, pipe, tap } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { compare } from "@grucloud/core/Common.js";
import { createAwsService } from "../AwsService.js";

import { ServiceCatalogBudgetResourceAssociation } from "./ServiceCatalogBudgetResourceAssociation.js";
import { ServiceCatalogConstraint } from "./ServiceCatalogConstraint.js";
import { ServiceCatalogOrganizationsAccess } from "./ServiceCatalogOrganizationsAccess.js";
import { ServiceCatalogPortfolio } from "./ServiceCatalogPortfolio.js";
import { ServiceCatalogPortfolioShare } from "./ServiceCatalogPortfolioShare.js";
import { ServiceCatalogProduct } from "./ServiceCatalogProduct.js";
import { ServiceCatalogProductPortfolioAssociation } from "./ServiceCatalogProductPortfolioAssociation.js";
import { ServiceCatalogPrincipalPortfolioAssociation } from "./ServiceCatalogPrincipalPortfolioAssociation.js";
import { ServiceCatalogProvisionedProduct } from "./ServiceCatalogProvisionedProduct.js";
import { ServiceCatalogProvisioningArtifact } from "./ServiceCatalogProvisioningArtifact.js";
import { ServiceCatalogServiceAction } from "./ServiceCatalogServiceAction.js";
import { ServiceCatalogServiceActionAssociation } from "./ServiceCatalogServiceActionAssociation.js";
import { ServiceCatalogTagOption } from "./ServiceCatalogTagOption.js";
import { ServiceCatalogTagOptionResourceAssociation } from "./ServiceCatalogTagOptionResourceAssociation.js";

const GROUP = "ServiceCatalog";

export default pipe([
  () => [
    ServiceCatalogBudgetResourceAssociation({}),
    ServiceCatalogConstraint({}),
    ServiceCatalogOrganizationsAccess({}),
    ServiceCatalogPortfolio({}),
    ServiceCatalogPortfolioShare({}),
    ServiceCatalogProduct({}),
    ServiceCatalogProductPortfolioAssociation({}),
    ServiceCatalogPrincipalPortfolioAssociation({}),
    ServiceCatalogProvisionedProduct({}),
    ServiceCatalogProvisioningArtifact({}),
    ServiceCatalogServiceAction({}),
    ServiceCatalogServiceActionAssociation({}),
    ServiceCatalogTagOption({}),
    ServiceCatalogTagOptionResourceAssociation({}),
  ],
  map(
    pipe([
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
      }),
    ])
  ),
]);
