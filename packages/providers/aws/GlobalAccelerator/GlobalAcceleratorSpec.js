import assert from "node:assert";
import { all, defaultsDeep, map, pipe } from "riocuru";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";
import { GlobalAcceleratorAccelerator } from "./GlobalAcceleratorAccelerator.js";
import { GlobalAcceleratorCustomRoutingAccelerator } from "./GlobalAcceleratorCustomRoutingAccelerator.js";
import { GlobalAcceleratorCustomRoutingEndpointGroup } from "./GlobalAcceleratorCustomRoutingEndpointGroup.js";
import { GlobalAcceleratorCustomRoutingListener } from "./GlobalAcceleratorCustomRoutingListener.js";

import { GlobalAcceleratorEndpointGroup } from "./GlobalAcceleratorEndpointGroup.js";
import { GlobalAcceleratorListener } from "./GlobalAcceleratorListener.js";

const GROUP = "GlobalAccelerator";
const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });
const cost = createCost(import.meta.dirname);

export default pipe(
  () => ({ compare, cost }),
  all([
    GlobalAcceleratorAccelerator,
    GlobalAcceleratorCustomRoutingAccelerator,
    GlobalAcceleratorCustomRoutingEndpointGroup,
    GlobalAcceleratorCustomRoutingListener,
    GlobalAcceleratorEndpointGroup,
    GlobalAcceleratorListener,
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
