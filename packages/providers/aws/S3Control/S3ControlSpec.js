import assert from "node:assert";
import { all, defaultsDeep, get, map, pipe } from "riocuru";

import { compareAws } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

const GROUP = "S3Control";

const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });
const cost = createCost();

import { S3ControlAccessPoint } from "./S3ControlAccessPoint.js";

import { S3ControlMultiRegionAccessPoint } from "./S3ControlMultiRegionAccessPoint.js";
import { S3ControlObjectLambdaAccessPoint } from "./S3ControlObjectLambdaAccessPoint.js";
import { S3ControlStorageLensConfiguration } from "./S3ControlStorageLensConfiguration.js";

export default pipe(
  () => ({ compare, cost }),
  all([
    //
    S3ControlAccessPoint,
    S3ControlMultiRegionAccessPoint,
    S3ControlObjectLambdaAccessPoint,
    S3ControlStorageLensConfiguration,
  ]),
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
