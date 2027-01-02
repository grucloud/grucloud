import assert from "node:assert";
import path from "node:path";
import { all, defaultsDeep, map, pipe, tap } from "riocuru";
import { compareAws } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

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
// No price list: AWS only bills the queries, and what is stored. The VPC endpoints have the prices of EC2.
const cost = createCost(path.join(import.meta.dirname, "../EC2"));

export default pipe(
  () => ({ compare, cost }),
  all([
    RedshiftServerlessEndpointAccess,
    RedshiftServerlessNamespace,
    RedshiftServerlessSnapshot,
    RedshiftServerlessResourcePolicy,
    RedshiftServerlessUsageLimit,
    RedshiftServerlessWorkgroup,
  ]),
  map(pipe(withReadOnlyFields(import.meta.dirname), createAwsService)),
  map(
    defaultsDeep({
      group: GROUP,
      tagsKey,
      compare: compare({}),
    })
  )
);
