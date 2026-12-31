import assert from "node:assert";
import { defaultsDeep, get, map, omit, pipe, tap } from "riocuru";

import { compareAws } from "../AwsCommon.js";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { Inspector2DelegatedAdminAccount } from "./Inspector2DelegatedAdminAccount.js";
import { Inspector2Enabler } from "./Inspector2Enabler.js";
import { Inspector2OrganizationConfiguration } from "./Inspector2OrganizationConfiguration.js";

const GROUP = "Inspector2";

const tagsKey = "Tags";

const compare = compareAws({ tagsKey });

export default pipe(
  () => [
    Inspector2DelegatedAdminAccount({ compare }),
    Inspector2Enabler({ compare }),
    Inspector2OrganizationConfiguration({ compare }),
  ],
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
