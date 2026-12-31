import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";
import { GlobalAcceleratorAccelerator } from "./GlobalAcceleratorAccelerator.js";
import { GlobalAcceleratorCustomRoutingAccelerator } from "./GlobalAcceleratorCustomRoutingAccelerator.js";
import { GlobalAcceleratorCustomRoutingEndpointGroup } from "./GlobalAcceleratorCustomRoutingEndpointGroup.js";
import { GlobalAcceleratorCustomRoutingListener } from "./GlobalAcceleratorCustomRoutingListener.js";

import { GlobalAcceleratorEndpointGroup } from "./GlobalAcceleratorEndpointGroup.js";
import { GlobalAcceleratorListener } from "./GlobalAcceleratorListener.js";

const GROUP = "GlobalAccelerator";
const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });

export default pipe(
  () => [
    GlobalAcceleratorAccelerator({}),
    GlobalAcceleratorCustomRoutingAccelerator({}),
    GlobalAcceleratorCustomRoutingEndpointGroup({ compare }),
    GlobalAcceleratorCustomRoutingListener({}),
    GlobalAcceleratorEndpointGroup({}),
    GlobalAcceleratorListener({}),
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
