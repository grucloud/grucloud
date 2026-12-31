import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";
import { compareAws } from "../AwsCommon.js";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Transfer.html

import { TransferAccess } from "./TransferAccess.js";
import { TransferServer } from "./TransferServer.js";
import { TransferUser } from "./TransferUser.js";
import { TransferWorkflow } from "./TransferWorkflow.js";

const GROUP = "Transfer";

const compare = compareAws({});

export default pipe(
  () => [
    TransferAccess({ compare }),
    TransferServer({ compare }),
    TransferUser({ compare }),
    TransferWorkflow({ compare }),
  ],
  map(pipe(withReadOnlyFields(import.meta.dirname), createAwsService)),
  map(
    defaultsDeep({
      group: GROUP,
      compare: compare({}),
    })
  )
);
