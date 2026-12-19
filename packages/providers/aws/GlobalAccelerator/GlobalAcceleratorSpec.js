import assert from "node:assert";
import rubico from "rubico";
const { tap, pipe, map } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;

import { createAwsService } from "../AwsService.js";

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

export default pipe([
  () => [
    GlobalAcceleratorAccelerator({}),
    GlobalAcceleratorCustomRoutingAccelerator({}),
    GlobalAcceleratorCustomRoutingEndpointGroup({}),
    GlobalAcceleratorCustomRoutingListener({}),
    GlobalAcceleratorEndpointGroup({}),
    GlobalAcceleratorListener({}),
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
