import assert from "node:assert";
import { defaultsDeep, get, map, pipe, tap } from "riocuru";

import { compareAws } from "../AwsCommon.js";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

const GROUP = "S3Control";

const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });

import { S3ControlAccessPoint } from "./S3ControlAccessPoint.js";

import { S3ControlMultiRegionAccessPoint } from "./S3ControlMultiRegionAccessPoint.js";
import { S3ControlObjectLambdaAccessPoint } from "./S3ControlObjectLambdaAccessPoint.js";
import { S3ControlStorageLensConfiguration } from "./S3ControlStorageLensConfiguration.js";

export default pipe(
  () => [
    //
    S3ControlAccessPoint({ compare }),
    S3ControlMultiRegionAccessPoint({ compare }),
    S3ControlObjectLambdaAccessPoint({ compare }),
    S3ControlStorageLensConfiguration({ compare }),
  ],
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
        tagsKey,
      })
    )
  )
);
