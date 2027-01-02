import assert from "node:assert";
import { all, defaultsDeep, get, map, pipe } from "riocuru";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";
import { createCost } from "../AwsCost.js";

import { GlueClassifier } from "./GlueClassifier.js";
import { GlueConnection } from "./GlueConnection.js";
import { GlueCrawler } from "./GlueCrawler.js";
import { GlueDatabase } from "./GlueDatabase.js";
import { GlueDevEndpoint } from "./GlueDevEndpoint.js";
import { GlueJob } from "./GlueJob.js";
import { GlueMLTransform } from "./GlueMLTransform.js";
import { GluePartition } from "./GluePartition.js";
import { GlueRegistry } from "./GlueRegistry.js";
import { GlueResourcePolicy } from "./GlueResourcePolicy.js";
import { GlueSchema } from "./GlueSchema.js";
import { GlueSecurityConfiguration } from "./GlueSecurityConfiguration.js";
import { GlueTable } from "./GlueTable.js";
import { GlueTrigger } from "./GlueTrigger.js";
import { GlueUserDefinedFunction } from "./GlueUserDefinedFunction.js";
import { GlueWorkflow } from "./GlueWorkflow.js";

const GROUP = "Glue";

const tagsKey = "Tags";

const compare = compareAws({ tagsKey });
const cost = createCost(import.meta.dirname);

export default pipe(
  () => ({ compare, cost }),
  all([
    GlueClassifier,
    GlueConnection,
    GlueCrawler,
    GlueDatabase,
    GlueDevEndpoint,
    GlueJob,
    GlueMLTransform,
    GluePartition,
    GlueRegistry,
    GlueResourcePolicy,
    GlueSchema,
    GlueSecurityConfiguration,
    GlueTable,
    GlueTrigger,
    GlueUserDefinedFunction,
    GlueWorkflow,
  ]),
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        tagsKey,
        compare: compare({}),
      })
    )
  )
);
