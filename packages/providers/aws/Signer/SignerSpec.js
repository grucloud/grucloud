import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";

import { compareAws } from "../AwsCommon.js";
import { free } from "../AwsCost.js";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { SignerSigningJob } from "./SignerSigningJob.js";
import { SignerSigningProfile } from "./SignerSigningProfile.js";
import { SignerSigningProfilePermission } from "./SignerSigningProfilePermission.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Signer.html
const GROUP = "Signer";
const tagsKey = "tags";
const compare = compareAws({ tagsKey, key: "key" });

export default pipe(
  () => [
    //
    SignerSigningJob({}),
    SignerSigningProfile({ compare }),
    SignerSigningProfilePermission({}),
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
