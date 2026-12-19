import assert from "node:assert";
import rubico from "rubico";
const { tap, pipe, map, get } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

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

export default pipe([
  () => [
    OrganisationsAccount({}),
    OrganisationsPolicy({}),
    OrganisationsPolicyAttachment({}),
    OrganisationsOrganisation({}),
    OrganisationsOrganisationalUnit({}),
    OrganisationsRoot({}),
  ],
  map(
    pipe([
      createAwsService,
      defaultsDeep({
        group: GROUP,
        isOurMinion,
        compare: compareOrganisations({}),
      }),
    ])
  ),
]);
