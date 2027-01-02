import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";
import { compareAws } from "../AwsCommon.js";
import { free } from "../AwsCost.js";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

// https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/Schemas.html

import { SchemasDiscoverer } from "./SchemasDiscoverer.js";
import { SchemasRegistry } from "./SchemasRegistry.js";
import { SchemasRegistryPolicy } from "./SchemasRegistryPolicy.js";
import { SchemasSchema } from "./SchemasSchema.js";

const GROUP = "Schemas";

const compare = compareAws({});

export default pipe(
  () => [
    SchemasDiscoverer({}),
    SchemasRegistry({}),
    SchemasRegistryPolicy({}),
    SchemasSchema({}),
  ],
  map(pipe(withReadOnlyFields(import.meta.dirname), createAwsService)),
  map(
    defaultsDeep({
      group: GROUP,
      compare: compare({}),
      cost: free,
    })
  )
);
