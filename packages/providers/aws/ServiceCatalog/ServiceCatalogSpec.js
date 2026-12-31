import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";
import { compare } from "@grucloud/core/Common.js";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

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

export default pipe(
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
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
      })
    )
  )
);
