import assert from "node:assert";
import rubico from "rubico";
const { pipe, map, tap } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { compareAws } from "../AwsCommon.js";
import { createAwsService } from "../AwsService.js";

import { SignerSigningJob } from "./SignerSigningJob.js";
import { SignerSigningProfile } from "./SignerSigningProfile.js";
import { SignerSigningProfilePermission } from "./SignerSigningProfilePermission.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Signer.html
const GROUP = "Signer";
const tagsKey = "tags";
const compare = compareAws({ tagsKey, key: "key" });

export default pipe([
  () => [
    //
    SignerSigningJob({}),
    SignerSigningProfile({ compare }),
    SignerSigningProfilePermission({}),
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
