import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";
import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";

const GROUP = "Comprehend";

const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });

import { ComprehendDocumentClassifier } from "./ComprehendDocumentClassifier.js";

import { ComprehendEntityRecognizer } from "./ComprehendEntityRecognizer.js";

export default pipe(
  () => [
    //
    ComprehendDocumentClassifier({}),
    ComprehendEntityRecognizer({}),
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
