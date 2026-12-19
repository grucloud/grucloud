import assert from "node:assert";
import rubico from "rubico";
const { map, pipe, tap, get, omit } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { compareAws } from "../AwsCommon.js";
import { createAwsService } from "../AwsService.js";

import { Inspector2DelegatedAdminAccount } from "./Inspector2DelegatedAdminAccount.js";
import { Inspector2Enabler } from "./Inspector2Enabler.js";
import { Inspector2OrganizationConfiguration } from "./Inspector2OrganizationConfiguration.js";

const GROUP = "Inspector2";

const tagsKey = "Tags";

const compare = compareAws({ tagsKey });

export default pipe([
  () => [
    Inspector2DelegatedAdminAccount({ compare }),
    Inspector2Enabler({ compare }),
    Inspector2OrganizationConfiguration({ compare }),
  ],
  map(
    pipe([
      createAwsService,
      defaultsDeep({
        group: GROUP,
        tagsKey,
        compare: compare({}),
      }),
    ])
  ),
]);
