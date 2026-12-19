import assert from "node:assert";
import rubico from "rubico";
const { map, pipe, tap } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { compareAws } from "../AwsCommon.js";

import { createAwsService } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/RedshiftServerless.html

import { RedshiftServerlessEndpointAccess } from "./RedshiftServerlessEndpointAccess.js";
import { RedshiftServerlessNamespace } from "./RedshiftServerlessNamespace.js";
import { RedshiftServerlessSnapshot } from "./RedshiftServerlessSnapshot.js";
import { RedshiftServerlessResourcePolicy } from "./RedshiftServerlessResourcePolicy.js";

import { RedshiftServerlessUsageLimit } from "./RedshiftServerlessUsageLimit.js";
import { RedshiftServerlessWorkgroup } from "./RedshiftServerlessWorkgroup.js";

const GROUP = "RedshiftServerless";

const tagsKey = "tags";
const compare = compareAws({ tagsKey, key: "key" });

export default pipe([
  () => [
    RedshiftServerlessEndpointAccess({}),
    RedshiftServerlessNamespace({ compare }),
    RedshiftServerlessSnapshot({}),
    RedshiftServerlessResourcePolicy({}),
    RedshiftServerlessUsageLimit({}),
    RedshiftServerlessWorkgroup({}),
  ],
  map(createAwsService),
  map(
    defaultsDeep({
      group: GROUP,
      tagsKey,
      compare: compare({}),
    })
  ),
]);
