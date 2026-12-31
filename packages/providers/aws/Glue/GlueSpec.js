import assert from "node:assert";
import { defaultsDeep, get, map, pipe, tap } from "riocuru";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";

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

export default pipe(
  () => [
    GlueClassifier({ compare }),
    GlueConnection({ compare }),
    GlueCrawler({ compare }),
    GlueDatabase({ compare }),
    GlueDevEndpoint({ compare }),
    GlueJob({ compare }),
    GlueMLTransform({ compare }),
    GluePartition({ compare }),
    GlueRegistry({ compare }),
    GlueResourcePolicy({ compare }),
    GlueSchema({ compare }),
    GlueSecurityConfiguration({ compare }),
    GlueTable({ compare }),
    GlueTrigger({ compare }),
    GlueUserDefinedFunction({ compare }),
    GlueWorkflow({ compare }),
  ],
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
