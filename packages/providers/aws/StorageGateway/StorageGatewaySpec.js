import assert from "node:assert";
import rubico from "rubico";
const { map, pipe, tap } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { compareAws } from "../AwsCommon.js";

import { createAwsService } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/StorageGateway.html

import { StorageGatewayCache } from "./StorageGatewayCache.js";
import { StorageGatewayGateway } from "./StorageGatewayGateway.js";
import { StorageGatewayTapePool } from "./StorageGatewayTapePool.js";
import { StorageGatewayVolume } from "./StorageGatewayVolume.js";

const GROUP = "StorageGateway";

const compare = compareAws({});

export default pipe([
  () => [
    StorageGatewayCache({ compare }),
    StorageGatewayGateway({ compare }),
    StorageGatewayTapePool({ compare }),
    StorageGatewayVolume({ compare }),
  ],
  map(
    pipe([
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
      }),
    ])
  ),
]);
