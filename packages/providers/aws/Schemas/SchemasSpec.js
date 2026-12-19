import assert from "node:assert";
import rubico from "rubico";
const { map, pipe, tap } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { compareAws } from "../AwsCommon.js";

import { createAwsService } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Schemas.html

import { SchemasDiscoverer } from "./SchemasDiscoverer.js";
import { SchemasRegistry } from "./SchemasRegistry.js";
import { SchemasRegistryPolicy } from "./SchemasRegistryPolicy.js";
import { SchemasSchema } from "./SchemasSchema.js";

const GROUP = "Schemas";

const compare = compareAws({});

export default pipe([
  () => [
    SchemasDiscoverer({}),
    SchemasRegistry({}),
    SchemasRegistryPolicy({}),
    SchemasSchema({}),
  ],
  map(createAwsService),
  map(
    defaultsDeep({
      group: GROUP,
      compare: compare({}),
    })
  ),
]);
