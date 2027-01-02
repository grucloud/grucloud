import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";
import { compareAws } from "../AwsCommon.js";
import { free } from "../AwsCost.js";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Amplify.html

import { AmplifyApp } from "./AmplifyApp.js";
import { AmplifyBackendEnvironment } from "./AmplifyBackendEnvironment.js";
import { AmplifyBranch } from "./AmplifyBranch.js";
import { AmplifyDomainAssociation } from "./AmplifyDomainAssociation.js";
import { AmplifyWebhook } from "./AmplifyWebhook.js";

const GROUP = "Amplify";
const tagsKey = "tags";
const compare = compareAws({ tagsKey, key: "key" });

export default pipe(
  () => [
    AmplifyApp({ compare }),
    AmplifyBackendEnvironment({}),
    AmplifyBranch({ compare }),
    AmplifyDomainAssociation({}),
    AmplifyWebhook({}),
  ],
  map(pipe(withReadOnlyFields(import.meta.dirname), createAwsService)),
  map(
    defaultsDeep({
      group: GROUP,
      tagsKey,
      compare: compare({}),
      cost: free,
    })
  )
);
