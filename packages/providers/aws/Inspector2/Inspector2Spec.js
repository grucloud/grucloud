import assert from "node:assert";
import { all, defaultsDeep, get, map, omit, pipe } from "riocuru";

import { compareAws } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { Inspector2DelegatedAdminAccount } from "./Inspector2DelegatedAdminAccount.js";
import { Inspector2Enabler } from "./Inspector2Enabler.js";
import { Inspector2OrganizationConfiguration } from "./Inspector2OrganizationConfiguration.js";

const GROUP = "Inspector2";

const tagsKey = "Tags";

const compare = compareAws({ tagsKey });
const cost = createCost();

export default pipe(
  () => ({ compare, cost }),
  all([
    Inspector2DelegatedAdminAccount,
    Inspector2Enabler,
    Inspector2OrganizationConfiguration,
  ]),
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        tagsKey,
        compare: compare({}),
      })
    )
  )
);
