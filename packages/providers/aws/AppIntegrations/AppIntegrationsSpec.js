import assert from "node:assert";
import rubico from "rubico";
const { map, pipe, tap } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { compareAws } from "../AwsCommon.js";

import { createAwsService } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/AppIntegrations.html

import { AppIntegrationsEventIntegration } from "./AppIntegrationsEventIntegration.js";

import { AppIntegrationsDataIntegration } from "./AppIntegrationsDataIntegration.js";

const GROUP = "AppIntegrations";

const tagsKey = "tags";
const compare = compareAws({ tagsKey, key: "key" });

export default pipe([
  () => [
    AppIntegrationsEventIntegration({ compare }),
    AppIntegrationsDataIntegration({}),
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
