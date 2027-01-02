import assert from "node:assert";
import { all, defaultsDeep, map, pipe, tap } from "riocuru";
import { compareAws } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Transfer.html

import { TransferAccess } from "./TransferAccess.js";
import { TransferServer } from "./TransferServer.js";
import { TransferUser } from "./TransferUser.js";
import { TransferWorkflow } from "./TransferWorkflow.js";

const GROUP = "Transfer";

const compare = compareAws({});
const cost = createCost(import.meta.dirname);

export default pipe(
  () => ({ cost }),
  all([TransferAccess, TransferServer, TransferUser, TransferWorkflow]),
  map(pipe(withReadOnlyFields(import.meta.dirname), createAwsService)),
  map(
    defaultsDeep({
      group: GROUP,
      compare: compare({}),
    })
  )
);
