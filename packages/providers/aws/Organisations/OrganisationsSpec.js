import assert from "node:assert";
import { defaultsDeep, get, map, pipe, tap } from "riocuru";

import { createAwsService } from "../AwsService.js";

import { isOurMinion, compareAws } from "../AwsCommon.js";
import { OrganisationsAccount } from "./OrganisationsAccount.js";
import { OrganisationsPolicy } from "./OrganisationsPolicy.js";
import { OrganisationsPolicyAttachment } from "./OrganisationsPolicyAttachment.js";
import { OrganisationsOrganisation } from "./OrganisationsOrganisation.js";
import { OrganisationsOrganisationalUnit } from "./OrganisationsOrganisationalUnit.js";
import { OrganisationsRoot } from "./OrganisationsRoot.js";

const GROUP = "Organisations";

const compareOrganisations = compareAws({});

export default pipe(
  () => [
    OrganisationsAccount({}),
    OrganisationsPolicy({}),
    OrganisationsPolicyAttachment({}),
    OrganisationsOrganisation({}),
    OrganisationsOrganisationalUnit({}),
    OrganisationsRoot({}),
  ],
  map(
    pipe(
      createAwsService,
      defaultsDeep({
        group: GROUP,
        isOurMinion,
        compare: compareOrganisations({}),
      })
    )
  )
);
