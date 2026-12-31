import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";
import { compareAws } from "../AwsCommon.js";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Synthetics.html

import { SyntheticsCanary } from "./SyntheticsCanary.js";
import { SyntheticsGroup } from "./SyntheticsGroup.js";

const GROUP = "Synthetics";

const compare = compareAws({});

export default pipe(
  () => [
    //
    SyntheticsCanary({ compare }),
    SyntheticsGroup({ compare }),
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
