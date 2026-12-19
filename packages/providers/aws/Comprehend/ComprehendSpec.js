import assert from "node:assert";
import rubico from "rubico";
const { tap, pipe, map } = rubico;
import rubicoX from "rubico/x/index.js";
const { defaultsDeep } = rubicoX;
import { createAwsService } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";

const GROUP = "Comprehend";

const tagsKey = "Tags";
const compare = compareAws({ tagsKey, key: "Key" });

import { ComprehendDocumentClassifier } from "./ComprehendDocumentClassifier.js";

import { ComprehendEntityRecognizer } from "./ComprehendEntityRecognizer.js";

export default pipe([
  () => [
    //
    ComprehendDocumentClassifier({}),
    ComprehendEntityRecognizer({}),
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
