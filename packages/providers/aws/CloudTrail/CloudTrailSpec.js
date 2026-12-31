import assert from "node:assert";
import {
  and,
  assign,
  defaultsDeep,
  first,
  get,
  isEmpty,
  lte,
  map,
  omit,
  pipe,
  size,
  tap,
  when,
} from "riocuru";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { compareAws, isOurMinion } from "../AwsCommon.js";

import { CloudTrail } from "./CloudTrail.js";
import { CloudTrailChannel } from "./CloudTrailChannel.js";

import { CloudTrailEventDataStore } from "./CloudTrailEventDataStore.js";
import { CloudTrailOrganizationDelegatedAdmin } from "./CloudTrailOrganizationDelegatedAdmin.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CloudTrail.html
const GROUP = "CloudTrail";
const tagsKey = "Tags";
const compare = compareAws({ tagsKey });

export default pipe(
  () => [
    //
    CloudTrail({ compare }),
    CloudTrailChannel({ compare }),
    CloudTrailEventDataStore({ compare }),
    CloudTrailOrganizationDelegatedAdmin({}),
  ],
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        tagsKey,
        compare: compare({}),
        isOurMinion,
      })
    )
  )
);
