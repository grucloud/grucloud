import assert from "node:assert";
import rubico from "rubico";
const { tap, pipe, map, get } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { compareAws } from "../AwsCommon.js";

import { createAwsService } from "../AwsService.js";

const GROUP = "S3Control";

const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });

import { S3ControlAccessPoint } from "./S3ControlAccessPoint.js";

import { S3ControlMultiRegionAccessPoint } from "./S3ControlMultiRegionAccessPoint.js";
import { S3ControlObjectLambdaAccessPoint } from "./S3ControlObjectLambdaAccessPoint.js";
import { S3ControlStorageLensConfiguration } from "./S3ControlStorageLensConfiguration.js";

export default pipe([
  () => [
    //
    S3ControlAccessPoint({ compare }),
    S3ControlMultiRegionAccessPoint({ compare }),
    S3ControlObjectLambdaAccessPoint({ compare }),
    S3ControlStorageLensConfiguration({ compare }),
  ],
  map(
    pipe([
      createAwsService,
      defaultsDeep({
        group: GROUP,
        compare: compare({}),
        tagsKey,
      }),
    ])
  ),
]);
