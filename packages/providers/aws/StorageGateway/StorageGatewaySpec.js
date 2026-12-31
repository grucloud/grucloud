import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";
import { compareAws } from "../AwsCommon.js";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/StorageGateway.html

import { StorageGatewayCache } from "./StorageGatewayCache.js";
import { StorageGatewayGateway } from "./StorageGatewayGateway.js";
import { StorageGatewayTapePool } from "./StorageGatewayTapePool.js";
import { StorageGatewayVolume } from "./StorageGatewayVolume.js";

const GROUP = "StorageGateway";

const compare = compareAws({});

export default pipe(
  () => [
    StorageGatewayCache({ compare }),
    StorageGatewayGateway({ compare }),
    StorageGatewayTapePool({ compare }),
    StorageGatewayVolume({ compare }),
  ],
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
