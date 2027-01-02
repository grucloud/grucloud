import assert from "node:assert";
import { all, defaultsDeep, map, pipe } from "riocuru";
import { compareAws } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/StorageGateway.html

import { StorageGatewayCache } from "./StorageGatewayCache.js";
import { StorageGatewayGateway } from "./StorageGatewayGateway.js";
import { StorageGatewayTapePool } from "./StorageGatewayTapePool.js";
import { StorageGatewayVolume } from "./StorageGatewayVolume.js";

const GROUP = "StorageGateway";

const compare = compareAws({});
const cost = createCost(import.meta.dirname);

export default pipe(
  () => ({ compare, cost }),
  all([
    StorageGatewayCache,
    StorageGatewayGateway,
    StorageGatewayTapePool,
    StorageGatewayVolume,
  ]),
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
      })
    )
  )
);
