import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";
import { compareAws } from "../AwsCommon.js";
import { free } from "../AwsCost.js";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/AppIntegrations.html

import { AppIntegrationsEventIntegration } from "./AppIntegrationsEventIntegration.js";

import { AppIntegrationsDataIntegration } from "./AppIntegrationsDataIntegration.js";

const GROUP = "AppIntegrations";

const tagsKey = "Tags";
const compare = compareAws({ tagsKey });

export default pipe(
  () => [
    AppIntegrationsEventIntegration({ compare }),
    AppIntegrationsDataIntegration({}),
  ],
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        tagsKey,
        compare: compare({}),
        cost: free,
      })
    )
  )
);
