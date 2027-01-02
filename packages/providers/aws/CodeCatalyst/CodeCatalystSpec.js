import assert from "node:assert";
import { defaultsDeep, map, pipe, tap } from "riocuru";

import { createAwsService, withReadOnlyFields } from "../AwsService.js";

import { compareAws } from "../AwsCommon.js";
import { free } from "../AwsCost.js";
import { CodeCatalystProject } from "./CodeCatalystProject.js";
import { CodeCatalystSpace } from "./CodeCatalystSpace.js";

const GROUP = "CodeCatalyst";

// TODO no tag yet
const tagsKey = "tags";

const compare = compareAws({
  tagsKey,
  key: "key",
});

export default pipe(
  () => [
    //
    CodeCatalystProject({ compare }),
    CodeCatalystSpace({ compare }),
  ],
  map(
    pipe(
      withReadOnlyFields(import.meta.dirname),
      createAwsService,
      defaultsDeep({
        group: GROUP,
        tagsKey,
        compare: compare({}),
        cost: free,
      })
    )
  )
);
