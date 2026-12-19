import assert from "node:assert";
import rubico from "rubico";
const { map, pipe, tap } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { compareAws } from "../AwsCommon.js";

import { createAwsService } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Transfer.html

import { TransferAccess } from "./TransferAccess.js";
import { TransferServer } from "./TransferServer.js";
import { TransferUser } from "./TransferUser.js";
import { TransferWorkflow } from "./TransferWorkflow.js";

const GROUP = "Transfer";

const compare = compareAws({});

export default pipe([
  () => [
    TransferAccess({ compare }),
    TransferServer({ compare }),
    TransferUser({ compare }),
    TransferWorkflow({ compare }),
  ],
  map(createAwsService),
  map(
    defaultsDeep({
      group: GROUP,
      compare: compare({}),
    })
  ),
]);
