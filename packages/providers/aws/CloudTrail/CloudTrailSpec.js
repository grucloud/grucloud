import assert from "node:assert";
import {
  all,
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
  when,
} from "riocuru";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { compareAws, isOurMinion } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";

import { CloudTrail } from "./CloudTrail.js";
import { CloudTrailChannel } from "./CloudTrailChannel.js";

import { CloudTrailEventDataStore } from "./CloudTrailEventDataStore.js";
import { CloudTrailOrganizationDelegatedAdmin } from "./CloudTrailOrganizationDelegatedAdmin.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CloudTrail.html
const GROUP = "CloudTrail";
const tagsKey = "Tags";
const compare = compareAws({ tagsKey });
const cost = createCost();

export default pipe(
  () => ({ compare, cost }),
  all([
    //
    CloudTrail,
    CloudTrailChannel,
    CloudTrailEventDataStore,
    CloudTrailOrganizationDelegatedAdmin,
  ]),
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
